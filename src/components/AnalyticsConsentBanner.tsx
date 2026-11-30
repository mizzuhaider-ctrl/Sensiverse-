import React, { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import {
  ANALYTICS_CONSENT_EVENT,
  AnalyticsConsentStatus,
  getAnalyticsConsent,
  setAnalyticsConsent,
} from '../utils/analytics';
import { playCyberClick } from '../utils/sound';

interface AnalyticsConsentBannerProps {
  onConsentChange: (status: AnalyticsConsentStatus) => void;
  onNavigate: (path: string) => void;
}

export const AnalyticsConsentBanner: React.FC<AnalyticsConsentBannerProps> = ({
  onConsentChange,
  onNavigate,
}) => {
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<AnalyticsConsentStatus>('unset');

  useEffect(() => {
    setMounted(true);
    setStatus(getAnalyticsConsent());

    const syncConsent = () => {
      const next = getAnalyticsConsent();
      setStatus(next);
      onConsentChange(next);
    };

    window.addEventListener(ANALYTICS_CONSENT_EVENT, syncConsent);
    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, syncConsent);
    };
  }, [onConsentChange]);

  if (!mounted || status !== 'unset') {
    return null;
  }

  const handleAccept = () => {
    playCyberClick('click');
    setAnalyticsConsent('granted');
    setStatus('granted');
    onConsentChange('granted');
  };

  const handleDecline = () => {
    playCyberClick('click');
    setAnalyticsConsent('denied');
    setStatus('denied');
    onConsentChange('denied');
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    playCyberClick('click');
    onNavigate(path);
  };

  return (
    <aside
      role="region"
      aria-label="Analytics Cookie Consent"
      data-testid="analytics-consent-banner"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:max-w-md z-40 rounded-2xl bg-[#07100a]/95 backdrop-blur-md border border-[#00FF66]/40 p-4 shadow-[0_0_25px_rgba(0,0,0,0.85)]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-[#00FF66] font-cyber font-bold text-xs">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>ANALYTICS &amp; PRIVACY CHOICE</span>
        </div>
        <button
          type="button"
          onClick={handleDecline}
          aria-label="Decline analytics and close banner"
          className="text-zinc-400 hover:text-white p-1 rounded cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="mt-2 text-[11px] sm:text-xs text-zinc-300 leading-relaxed">
        SensiVerse uses optional Google Analytics 4 solely to measure route traffic and improve device guides—only if you accept. Read our{' '}
        <a
          href="/cookie-policy"
          onClick={(e) => handleLink(e, '/cookie-policy')}
          className="text-[#00FF66] hover:underline"
        >
          Cookie Policy
        </a>{' '}
        &amp;{' '}
        <a
          href="/privacy-policy"
          onClick={(e) => handleLink(e, '/privacy-policy')}
          className="text-[#00FF66] hover:underline"
        >
          Privacy Policy
        </a>
        .
      </p>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleDecline}
          className="px-3 py-2 min-h-[38px] rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-mono-code transition-colors cursor-pointer"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="px-3.5 py-2 min-h-[38px] rounded-lg bg-[#00FF66] hover:bg-[#00e65c] text-black text-xs font-cyber font-bold transition-colors cursor-pointer shadow-[0_0_12px_rgba(0,255,102,0.35)]"
        >
          Accept Analytics
        </button>
      </div>
    </aside>
  );
};
