/**
 * Short aliases → canonical paths. Targets match the live site (no trailing
 * slash). Every alias also works under each locale prefix (`/zh/privacy` →
 * `/zh/privacy-policy`).
 */
const ALIASES: Record<string, string> = {
  '/privacy': '/privacy-policy',
  '/terms': '/terms-of-service',
  '/about': '/',
  '/contact': '/',
  '/remove-bg': '/remove-bg-alternative',
  '/removebg': '/remove-bg-alternative',
  '/remove-bg-alternatives': '/remove-bg-alternative',
};

/**
 * Locale URL prefixes (every locale except the unprefixed base locale).
 * Kept as a plain list so this module stays importable from node tests;
 * must match project.inlang/settings.json.
 */
export const LOCALE_PREFIXES = ['zh', 'es', 'pt', 'de', 'fr', 'ja', 'id'] as const;

export function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function shortPathTarget(pathname: string): string | null {
  const path = normalizePathname(pathname);
  const prefixed = /^\/([a-z]{2})(\/.*)$/.exec(path);
  if (prefixed && (LOCALE_PREFIXES as readonly string[]).includes(prefixed[1])) {
    const target = ALIASES[prefixed[2]];
    if (!target) return null;
    return target === '/' ? `/${prefixed[1]}` : `/${prefixed[1]}${target}`;
  }
  return ALIASES[path] ?? null;
}

export function shortPathRedirect(req: Request): Response | null {
  const url = new URL(req.url);
  const target = shortPathTarget(url.pathname);
  if (!target) return null;
  url.pathname = target;
  return Response.redirect(url.toString(), 301);
}
