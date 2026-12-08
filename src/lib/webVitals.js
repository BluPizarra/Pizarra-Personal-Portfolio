/**
 * Lightweight Core Web Vitals observer for LCP, CLS, and INP.
 */
export const initWebVitalsMonitoring = () => {
  if (typeof window === 'undefined' || typeof PerformanceObserver === 'undefined') {
    return;
  }

  const metrics = {
    lcpMs: null,
    cls: 0,
    inpMs: 0,
  };
  window.__PORTFOLIO_VITALS__ = metrics;

  const observeMetric = (options, onEntries) => {
    try {
      const observer = new PerformanceObserver((list) => {
        onEntries(list.getEntries());
      });
      observer.observe(options);
    } catch {
      // Ignore unsupported PerformanceObserver entry types.
    }
  };

  observeMetric({ type: 'largest-contentful-paint', buffered: true }, (entries) => {
    const lastEntry = entries[entries.length - 1];
    if (!lastEntry) return;
    metrics.lcpMs = Math.round(lastEntry.startTime);
    if (import.meta.env.DEV) {
      console.debug(`[WebVitals] LCP: ${metrics.lcpMs}ms`);
    }
  });

  observeMetric({ type: 'layout-shift', buffered: true }, (entries) => {
    for (const entry of entries) {
      if (!entry.hadRecentInput) {
        metrics.cls = Number((metrics.cls + entry.value).toFixed(4));
      }
    }
    if (import.meta.env.DEV) {
      console.debug(`[WebVitals] CLS: ${metrics.cls}`);
    }
  });

  observeMetric({ type: 'event', durationThreshold: 40, buffered: true }, (entries) => {
    for (const entry of entries) {
      if (entry.interactionId) {
        const duration = Math.round(entry.processingEnd - entry.processingStart);
        if (duration > metrics.inpMs) {
          metrics.inpMs = duration;
        }
      }
    }
    if (import.meta.env.DEV && metrics.inpMs > 0) {
      console.debug(`[WebVitals] INP: ${metrics.inpMs}ms`);
    }
  });
};
