export const GA4_MEASUREMENT_ID = 'G-G5KYLBJQ1M';
export const ANALYTICS_CONSENT_STORAGE_KEY = 'sensiverse_analytics_consent_v1';
export const ANALYTICS_CONSENT_EVENT = 'sensiverse:analytics-consent';

export type AnalyticsConsentStatus = 'unset' | 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

let hasInjectedGtagScript = false;
let hasConfiguredGtag = false;
let lastTrackedPath: string | null = null;

export function getAnalyticsConsent(): AnalyticsConsentStatus {
  if (typeof window === 'undefined') return 'unset';
  try {
    const raw = window.localStorage?.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
    if (raw === 'granted' || raw === 'denied') {
      return raw;
    }
    return 'unset';
  } catch {
    return 'unset';
  }
}

export function setAnalyticsConsent(status: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage?.setItem(ANALYTICS_CONSENT_STORAGE_KEY, status);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }

  window[`ga-disable-${GA4_MEASUREMENT_ID}`] = status !== 'granted';

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: status,
    });
  }

  if (status !== 'granted') {
    lastTrackedPath = null;
  }

  try {
    window.dispatchEvent(new CustomEvent(ANALYTICS_CONSENT_EVENT, { detail: status }));
  } catch {
    // Ignore in restricted environments
  }
}

export function isGtagScriptPresent(): boolean {
  if (typeof document === 'undefined') return false;
  return Boolean(
    document.querySelector(
      `script[data-ga4-id="${GA4_MEASUREMENT_ID}"], script[src*="googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}"]`
    )
  );
}

/**
 * Dynamically initializes gtag.js once and only when analytics consent is granted.
 * Does not modify AdSense slots or ad personalization consent.
 */
export function ensureGtagLoaded(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  if (getAnalyticsConsent() !== 'granted') {
    window[`ga-disable-${GA4_MEASUREMENT_ID}`] = true;
    return false;
  }

  window[`ga-disable-${GA4_MEASUREMENT_ID}`] = false;

  if (!Array.isArray(window.dataLayer)) {
    window.dataLayer = [];
  }

  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      // Google's gtag.js reads Arguments objects pushed onto dataLayer
      window.dataLayer!.push(arguments as unknown);
      void args;
    };
  }

  if (!hasConfiguredGtag) {
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      wait_for_update: 500,
    });
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
    });
    window.gtag('js', new Date());
    window.gtag('config', GA4_MEASUREMENT_ID, {
      send_page_view: false,
      anonymize_ip: true,
    });
    hasConfiguredGtag = true;
  }

  if (!hasInjectedGtagScript && !isGtagScriptPresent()) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
    script.setAttribute('data-ga4-id', GA4_MEASUREMENT_ID);
    document.head.appendChild(script);
    hasInjectedGtagScript = true;
  } else if (isGtagScriptPresent()) {
    hasInjectedGtagScript = true;
  }

  return true;
}

/**
 * Tracks a single page_view event for the given normalized route path
 * whenever analytics consent has been granted, deduplicating identical
 * consecutive path hits.
 */
export function trackPageView(routePath: string, pageTitle?: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  if (getAnalyticsConsent() !== 'granted') {
    return false;
  }

  if (!ensureGtagLoaded() || typeof window.gtag !== 'function') {
    return false;
  }

  const normalized = ((routePath || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/').toLowerCase();
  if (lastTrackedPath === normalized) {
    return false;
  }

  window.gtag('event', 'page_view', {
    page_path: normalized,
    page_location: window.location.href,
    page_title: pageTitle || document.title,
    send_to: GA4_MEASUREMENT_ID,
  });

  lastTrackedPath = normalized;
  return true;
}

/**
 * Schedules non-blocking callback execution after initial hydration/paint
 * so analytics never competes with LCP or first interaction.
 */
export function scheduleNonBlockingAnalytics(task: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (typeof win.requestIdleCallback === 'function') {
    const idleId = win.requestIdleCallback(task, { timeout: 1500 });
    return () => {
      win.cancelIdleCallback?.(idleId);
    };
  }

  const timerId = window.setTimeout(task, 250);
  return () => {
    window.clearTimeout(timerId);
  };
}
