/**
 * Recent results, kept in IndexedDB on this device only. Nothing here is
 * ever sent anywhere: it lets someone come back and keep editing or
 * re-download without redoing the cutout.
 */
import type { EngineChoice, RemovalQuality } from '@/lib/bg/types';

export const HISTORY_LIMIT = 20;

export type HistoryEntry = {
  id: string;
  name: string;
  /** MIME type of the original file. */
  type: string;
  createdAt: number;
  width: number;
  height: number;
  engine: EngineChoice;
  quality: RemovalQuality;
  refined: boolean;
  durationMs: number;
  original: Blob;
  /** Transparent PNG cutout at full resolution. */
  cutout: Blob;
  /** Small preview for the history strip. */
  thumb: Blob;
};

const DB_NAME = 'cleanbg';
const DB_VERSION = 1;
const STORE = 'history';
const OFF_KEY = 'cleanbg:history:off';

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB unavailable'));
  if (!dbPromise) {
    dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const store = db.createObjectStore(STORE, { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt');
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('IndexedDB blocked'));
    }).catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

function done(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error('Transaction aborted'));
  });
}

export function historyEnabled(): boolean {
  try {
    return localStorage.getItem(OFF_KEY) !== '1';
  } catch {
    return false;
  }
}

export function setHistoryEnabled(on: boolean) {
  try {
    if (on) localStorage.removeItem(OFF_KEY);
    else localStorage.setItem(OFF_KEY, '1');
  } catch {
    // Storage unavailable: history simply stays off.
  }
}

/** Newest first. */
export async function listHistory(): Promise<HistoryEntry[]> {
  const db = await openDb();
  const tx = db.transaction(STORE, 'readonly');
  const request = tx.objectStore(STORE).getAll();
  await done(tx);
  return (request.result as HistoryEntry[]).sort((a, b) => b.createdAt - a.createdAt);
}

/** Keep the `keep` newest entries, delete the rest. */
async function prune(db: IDBDatabase, keep: number) {
  const tx = db.transaction(STORE, 'readwrite');
  const store = tx.objectStore(STORE);
  // Index cursor order = oldest first.
  const request = store.index('createdAt').getAllKeys();
  request.onsuccess = () => {
    const ids = request.result;
    for (const id of ids.slice(0, Math.max(0, ids.length - keep))) store.delete(id);
  };
  await done(tx);
}

async function put(db: IDBDatabase, entry: HistoryEntry) {
  const tx = db.transaction(STORE, 'readwrite');
  tx.objectStore(STORE).put(entry);
  await done(tx);
}

export async function saveHistory(entry: HistoryEntry): Promise<void> {
  if (!historyEnabled()) return;
  const db = await openDb();
  try {
    await put(db, entry);
  } catch (error) {
    // Most likely the storage quota: drop the oldest half and try once more.
    if (!(error instanceof DOMException) || error.name !== 'QuotaExceededError') throw error;
    await prune(db, Math.floor(HISTORY_LIMIT / 2));
    await put(db, entry);
  }
  await prune(db, HISTORY_LIMIT);
}

export async function updateHistoryCutout(id: string, cutout: Blob, thumb: Blob): Promise<void> {
  if (!historyEnabled()) return;
  const db = await openDb();
  const tx = db.transaction(STORE, 'readwrite');
  const store = tx.objectStore(STORE);
  const request = store.get(id);
  request.onsuccess = () => {
    const entry = request.result as HistoryEntry | undefined;
    if (entry) store.put({ ...entry, cutout, thumb });
  };
  await done(tx);
}

export async function deleteHistory(id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE, 'readwrite');
  tx.objectStore(STORE).delete(id);
  await done(tx);
}

export async function clearHistory(): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(STORE, 'readwrite');
  tx.objectStore(STORE).clear();
  await done(tx);
}
