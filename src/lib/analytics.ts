/**
 * Product analytics for the conversion funnel (GA4 via gtag, and Plausible
 * when configured). Events carry only coarse facts: model, engine, counts,
 * timings, formats. Never file names, image sizes, pixels, or error text.
 *
 * Funnel, in order:
 *   tool_images_added → model_download_start → model_download_complete
 *   → first_result → result_download / batch_zip_download
 * plus model_download_abandon (tab closed mid-download), processing_error,
 * hd_upgrade_ready and hd_rerun for the fast-start path.
 */
type Params = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = Window & {
  gtag?: (command: 'event', name: string, params?: Params) => void;
  plausible?: (name: string, options?: { props?: Params }) => void;
};

export function track(name: string, params: Params = {}, options: { beacon?: boolean } = {}) {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;
  const clean: Params = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) clean[key] = value;
  }
  try {
    w.gtag?.('event', name, options.beacon ? { ...clean, transport_type: 'beacon' } : clean);
  } catch {
    // Analytics must never break the tool.
  }
  try {
    w.plausible?.(name, { props: clean });
  } catch {
    // ignore
  }
}

/** Seconds since `start` (performance.now()), one decimal. */
export function secondsSince(start: number): number {
  return Math.round((performance.now() - start) / 100) / 10;
}
