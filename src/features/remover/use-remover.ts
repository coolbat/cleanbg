import { useCallback, useEffect, useRef, useState } from 'react';

import { secondsSince, track } from '@/lib/analytics';
import { isProbablyImageFile } from '@/lib/bg/formats';
import { engineKey } from '@/lib/bg/types';
import type {
  EngineChoice,
  RemovalErrorCode,
  RemovalProgress,
  RemovalQuality,
  UpgradeStatus,
} from '@/lib/bg/types';
import type { HistoryEntry } from '@/lib/history';

type Client = typeof import('@/lib/bg/client');
type RemovalResult = import('@/lib/bg/client').RemovalResult;

export type JobStatus = 'queued' | 'processing' | 'done' | 'error';

export type RemoverJob = {
  id: string;
  file: File;
  originalUrl: string;
  status: JobStatus;
  progress?: RemovalProgress;
  result?: RemovalResult;
  resultUrl?: string;
  code?: RemovalErrorCode;
  message?: string;
};

export type ImageSource = 'picker' | 'drop' | 'paste' | 'sample' | 'history';

// ---------------------------------------------------------------------------
// Funnel analytics shared by every remover on the page (one worker, one set
// of model downloads per tab).
// ---------------------------------------------------------------------------

type DownloadRecord = { start: number; progress: number; done: boolean; background: boolean };
const downloads = new Map<string, DownloadRecord>();
let firstImageAt: number | null = null;
let firstResultTracked = false;
let pagehideBound = false;

function bindPagehide() {
  if (pagehideBound || typeof window === 'undefined') return;
  pagehideBound = true;
  window.addEventListener('pagehide', () => {
    for (const [key, record] of downloads) {
      if (record.done) continue;
      const [model, provider] = key.split(':');
      track(
        'model_download_abandon',
        {
          model,
          provider,
          percent: Math.round(record.progress * 100),
          seconds: secondsSince(record.start),
          background: record.background,
        },
        { beacon: true },
      );
      record.done = true;
    }
  });
}

/** Watch engine progress for real (uncached) model downloads. */
function observeDownload(progress: RemovalProgress, background = false) {
  const engine = progress.engine;
  if (!engine) return;
  const key = engineKey(engine);
  const record = downloads.get(key);
  if (progress.stage === 'downloading') {
    if (!record) {
      bindPagehide();
      downloads.set(key, { start: performance.now(), progress: 0, done: false, background });
      track('model_download_start', {
        model: engine.model,
        provider: engine.provider,
        megabytes: progress.modelBytes ? Math.round(progress.modelBytes / 1e6) : undefined,
        background,
      });
    } else {
      record.progress = Math.max(record.progress, progress.progress);
    }
    return;
  }
  if (record && !record.done && progress.stage !== 'switching') {
    record.done = true;
    track('model_download_complete', {
      model: engine.model,
      provider: engine.provider,
      seconds: secondsSince(record.start),
      background,
    });
  }
}

export type RemoverState =
  | { phase: 'idle' }
  | { phase: 'active'; jobs: RemoverJob[]; selectedId: string };

let clientPromise: Promise<Client> | null = null;
function loadClient(): Promise<Client> {
  if (!clientPromise) clientPromise = import('@/lib/bg/client');
  return clientPromise;
}

function newId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function useRemover() {
  const [state, setState] = useState<RemoverState>({ phase: 'idle' });
  const [quality, setQuality] = useState<RemovalQuality>('fast');
  const [plan, setPlan] = useState<EngineChoice[] | null>(null);
  const [upgrade, setUpgrade] = useState<UpgradeStatus>({ state: 'idle', progress: 0 });
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [historyOn, setHistoryOn] = useState(false);
  const planRef = useRef<EngineChoice[] | null>(null);
  const qualityTouched = useRef(false);
  const qualityRef = useRef(quality);
  qualityRef.current = quality;
  const abortRef = useRef<AbortController | null>(null);
  const urlsRef = useRef<Set<string>>(new Set());
  const jobsRef = useRef<RemoverJob[]>([]);
  const selectedRef = useRef<string | null>(null);
  const pumping = useRef(false);
  const cancelledIds = useRef(new Set<string>());

  const trackUrl = (url: string) => {
    urlsRef.current.add(url);
    return url;
  };

  const closeJobBitmaps = (job: RemoverJob) => {
    job.result?.bitmap.close();
  };

  const publish = useCallback((jobs: RemoverJob[], selectedId: string) => {
    jobsRef.current = jobs;
    selectedRef.current = selectedId;
    setState({ phase: 'active', jobs, selectedId });
  }, []);

  const releaseAll = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    cancelledIds.current = new Set(jobsRef.current.map((j) => j.id));
    for (const job of jobsRef.current) closeJobBitmaps(job);
    jobsRef.current = [];
    selectedRef.current = null;
    for (const url of urlsRef.current) URL.revokeObjectURL(url);
    urlsRef.current.clear();
  }, []);

  const refreshHistory = useCallback(async () => {
    try {
      const { historyEnabled, listHistory } = await import('@/lib/history');
      const on = historyEnabled();
      setHistoryOn(on);
      setHistory(on ? await listHistory() : []);
    } catch {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    let disposed = false;
    let unsubscribe: (() => void) | undefined;
    loadClient()
      .then(async (client) => {
        const remover = client.getRemover();
        let upgradeStart = 0;
        unsubscribe = remover.onUpgrade((status) => {
          if (disposed) return;
          setUpgrade(status);
          const engine = status.engine;
          if (status.state === 'downloading' && status.progress === 0 && engine) {
            upgradeStart = performance.now();
            observeDownload(
              { stage: 'downloading', progress: 0, engine, modelBytes: undefined },
              true,
            );
          } else if (status.state === 'downloading' && engine) {
            observeDownload({ stage: 'downloading', progress: status.progress, engine }, true);
          } else if (status.state === 'ready' && engine) {
            observeDownload({ stage: 'done', progress: 1, engine }, true);
            track('hd_upgrade_ready', {
              model: engine.model,
              seconds: upgradeStart ? secondsSince(upgradeStart) : undefined,
            });
          } else if (status.state === 'failed' && engine) {
            track('hd_upgrade_failed', { model: engine.model });
          }
        });
        const nextPlan = await remover.init();
        if (!disposed) {
          planRef.current = nextPlan;
          setPlan(nextPlan);
          if (nextPlan[0]?.provider === 'webgpu') {
            setQuality((q) => (qualityTouched.current ? q : 'quality'));
          }
        }
        remover.prepare((progress) => observeDownload(progress)).catch(() => undefined);
      })
      .catch(() => undefined);
    void refreshHistory();
    return () => {
      disposed = true;
      unsubscribe?.();
    };
  }, [refreshHistory]);

  useEffect(() => () => releaseAll(), [releaseAll]);

  const runJob = useCallback(
    async (job: RemoverJob, nextQuality: RemovalQuality) => {
      if (cancelledIds.current.has(job.id)) return;
      const controller = new AbortController();
      abortRef.current = controller;

      const patch = (partial: Partial<RemoverJob>) => {
        const jobs = jobsRef.current.map((j) => (j.id === job.id ? { ...j, ...partial } : j));
        publish(jobs, selectedRef.current ?? job.id);
      };

      patch({
        status: 'processing',
        progress: { stage: 'preparing', progress: 0 },
        code: undefined,
        message: undefined,
      });

      try {
        const client = await loadClient();
        const remover = client.getRemover();
        const result = await remover.removeBackground(job.file, {
          quality: nextQuality,
          signal: controller.signal,
          onProgress: (progress) => {
            observeDownload(progress);
            if (controller.signal.aborted || cancelledIds.current.has(job.id)) return;
            patch({ progress });
          },
        });
        if (controller.signal.aborted || cancelledIds.current.has(job.id)) {
          result.bitmap.close();
          return;
        }
        const { exportCutout } = await import('@/lib/bg/compose');
        const png = await exportCutout(result.bitmap, { format: 'image/png' });
        patch({
          status: 'done',
          result,
          resultUrl: trackUrl(URL.createObjectURL(png)),
          progress: { stage: 'done', progress: 1, engine: result.engine },
        });

        const preferred = planRef.current?.[0];
        const fastStart = preferred?.model === 'ben2' && result.engine.model !== 'ben2';
        if (!firstResultTracked) {
          firstResultTracked = true;
          track('first_result', {
            model: result.engine.model,
            provider: result.engine.provider,
            quality: result.quality,
            seconds: firstImageAt ? secondsSince(firstImageAt) : undefined,
            fast_start: fastStart,
          });
        }
        track('image_processed', {
          model: result.engine.model,
          provider: result.engine.provider,
          quality: result.quality,
          refined: result.refined,
          seconds: Math.round(result.durationMs / 100) / 10,
        });

        void (async () => {
          try {
            const history = await import('@/lib/history');
            if (!history.historyEnabled()) return;
            const thumb = await exportCutout(result.bitmap, {
              format: 'image/webp',
              maxDimension: 240,
            });
            await history.saveHistory({
              id: job.id,
              name: job.file.name,
              type: job.file.type,
              createdAt: Date.now(),
              width: result.width,
              height: result.height,
              engine: result.engine,
              quality: result.quality,
              refined: result.refined,
              durationMs: result.durationMs,
              original: job.file,
              cutout: png,
              thumb,
            });
            await refreshHistory();
          } catch {
            // History is a convenience; a full disk must not break the tool.
          }
        })();
      } catch (error) {
        if (controller.signal.aborted || cancelledIds.current.has(job.id)) return;
        const client = await loadClient();
        if (client.isCancelled(error)) return;
        const err =
          error instanceof client.BackgroundRemovalError
            ? error
            : new client.BackgroundRemovalError('inference-failed', String(error));
        patch({ status: 'error', code: err.code, message: err.message });
        track('processing_error', { code: err.code });
      }
    },
    [publish, refreshHistory],
  );

  const pump = useCallback(async () => {
    if (pumping.current) return;
    pumping.current = true;
    try {
      while (true) {
        const next = jobsRef.current.find((j) => j.status === 'queued');
        if (!next) break;
        await runJob(next, qualityRef.current);
      }
    } finally {
      pumping.current = false;
      if (jobsRef.current.some((j) => j.status === 'queued')) void pump();
    }
  }, [runJob]);

  const processFiles = useCallback(
    (input: File | File[] | FileList | null | undefined, source: ImageSource = 'picker') => {
      if (!input) return;
      const list = input instanceof File ? [input] : Array.from(input);
      const files = list.filter(isProbablyImageFile);
      if (!files.length) return;
      if (firstImageAt === null) firstImageAt = performance.now();
      track('tool_images_added', { count: files.length, source });

      cancelledIds.current = new Set();
      const incoming: RemoverJob[] = files.map((file) => ({
        id: newId(),
        file,
        originalUrl: trackUrl(URL.createObjectURL(file)),
        status: 'queued',
      }));

      if (jobsRef.current.length === 0) {
        publish(incoming, incoming[0].id);
      } else {
        publish([...jobsRef.current, ...incoming], selectedRef.current ?? incoming[0].id);
      }
      void pump();
    },
    [publish, pump],
  );

  const reset = useCallback(() => {
    releaseAll();
    setState({ phase: 'idle' });
  }, [releaseAll]);

  const selectJob = useCallback((id: string) => {
    if (!jobsRef.current.some((j) => j.id === id)) return;
    publish(jobsRef.current, id);
  }, [publish]);

  const retryJob = useCallback(
    (id: string) => {
      const job = jobsRef.current.find((j) => j.id === id);
      if (!job) return;
      closeJobBitmaps(job);
      cancelledIds.current.delete(id);
      const jobs = jobsRef.current.map((j) =>
        j.id === id
          ? {
              ...j,
              status: 'queued' as const,
              result: undefined,
              resultUrl: undefined,
              code: undefined,
              message: undefined,
            }
          : j,
      );
      publish(jobs, id);
      void pump();
    },
    [publish, pump],
  );

  const changeQuality = useCallback(
    (next: RemovalQuality) => {
      qualityTouched.current = true;
      setQuality(next);
      const selected = selectedRef.current;
      if (!selected) return;
      const job = jobsRef.current.find((j) => j.id === selected);
      if (job && (job.status === 'done' || job.status === 'error')) {
        retryJob(selected);
      }
    },
    [retryJob],
  );

  const applyEdit = useCallback(
    async (blob: Blob) => {
      const selected = selectedRef.current;
      if (!selected) return;
      const job = jobsRef.current.find((j) => j.id === selected);
      if (!job?.result) return;
      const bitmap = await createImageBitmap(blob);
      job.result.bitmap.close();
      const resultUrl = trackUrl(URL.createObjectURL(blob));
      const jobs = jobsRef.current.map((j) =>
        j.id === selected
          ? {
              ...j,
              result: { ...j.result!, bitmap, width: bitmap.width, height: bitmap.height },
              resultUrl,
            }
          : j,
      );
      publish(jobs, selected);
      track('mask_edit_applied');

      void (async () => {
        try {
          const history = await import('@/lib/history');
          const { exportCutout } = await import('@/lib/bg/compose');
          const thumb = await exportCutout(bitmap, { format: 'image/webp', maxDimension: 240 });
          await history.updateHistoryCutout(selected, blob, thumb);
          await refreshHistory();
        } catch {
          // ignore
        }
      })();
    },
    [publish, refreshHistory],
  );

  /** Reopen a saved result without running the model again. */
  const restoreHistory = useCallback(
    async (entry: HistoryEntry) => {
      const existing = jobsRef.current.find((j) => j.id === entry.id);
      if (existing) {
        publish(jobsRef.current, existing.id);
        return;
      }
      const bitmap = await createImageBitmap(entry.cutout);
      const file = new File([entry.original], entry.name, { type: entry.type });
      const job: RemoverJob = {
        id: entry.id,
        file,
        originalUrl: trackUrl(URL.createObjectURL(entry.original)),
        status: 'done',
        result: {
          bitmap,
          width: entry.width,
          height: entry.height,
          engine: entry.engine,
          quality: entry.quality,
          refined: entry.refined,
          durationMs: entry.durationMs,
        },
        resultUrl: trackUrl(URL.createObjectURL(entry.cutout)),
        progress: { stage: 'done', progress: 1, engine: entry.engine },
      };
      cancelledIds.current.delete(entry.id);
      publish([...jobsRef.current, job], job.id);
      track('history_restore');
    },
    [publish],
  );

  const removeHistory = useCallback(
    async (id: string) => {
      const { deleteHistory } = await import('@/lib/history');
      await deleteHistory(id).catch(() => undefined);
      await refreshHistory();
    },
    [refreshHistory],
  );

  const clearAllHistory = useCallback(async () => {
    const { clearHistory } = await import('@/lib/history');
    await clearHistory().catch(() => undefined);
    await refreshHistory();
  }, [refreshHistory]);

  const toggleHistory = useCallback(
    async (on: boolean) => {
      const history = await import('@/lib/history');
      history.setHistoryEnabled(on);
      if (!on) await history.clearHistory().catch(() => undefined);
      track('history_toggle', { on });
      await refreshHistory();
    },
    [refreshHistory],
  );

  const process = useCallback(
    (file: File, source: ImageSource = 'picker') => processFiles(file, source),
    [processFiles],
  );

  const retry = useCallback(() => {
    if (selectedRef.current) retryJob(selectedRef.current);
  }, [retryJob]);

  return {
    state,
    quality,
    plan,
    upgrade,
    history,
    historyOn,
    restoreHistory,
    removeHistory,
    clearAllHistory,
    toggleHistory,
    process,
    processFiles,
    reset,
    retry,
    retryJob,
    selectJob,
    changeQuality,
    applyEdit,
  };
}
