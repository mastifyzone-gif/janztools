import { useEffect, useState } from 'react';
import { Link } from '../utils/router';

const CONSENT_STORAGE_KEY = 'clearkit_consent';

type ConsentChoice = 'accepted' | 'essential';

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const existing = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!existing) {
        setVisible(true);
      }
    } catch {
      // ignore storage errors
    }

    const handleReopen = () => setVisible(true);
    window.addEventListener('clearkit:open-consent', handleReopen);
    return () => window.removeEventListener('clearkit:open-consent', handleReopen);
  }, []);

  const saveChoice = (choice: ConsentChoice) => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ choice, updatedAt: new Date().toISOString() })
      );
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and privacy notice"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-xs shadow-[0_-4px_20px_rgba(15,23,42,0.06)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
          ClearKit runs tools locally in your browser using essential local storage for recent tools and preferences. No ad or analytics tracking loads without your consent. Read our{' '}
          <Link href="/privacy-policy" className="font-medium text-blue-700 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => saveChoice('essential')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[38px]"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => saveChoice('accepted')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap min-h-[38px]"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
