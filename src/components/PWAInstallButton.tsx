import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, CheckCircle2, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { Language } from '../types';

interface PWAInstallButtonProps {
  language: Language;
  variant?: 'primary' | 'subtle';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language,
  variant = 'primary',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const isHi = language === 'hinglish';

  if (isInstalled) {
    return (
      <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>{isHi ? 'App Installed (Offline Ready)' : 'Installed on Device (Offline Ready)'}</span>
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={
          variant === 'primary'
            ? 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0'
            : 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 whitespace-nowrap shrink-0'
        }
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>{isHi ? 'Phone Mein Install Karein' : 'Install Offline App'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <Smartphone className="h-4 w-4 shrink-0" />
          <span>{isHi ? 'iPhone Par Install Karein' : 'Install on iPhone'}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-900">
                  {isHi ? 'iPhone / iPad par Install Karein' : 'Install on iPhone / iPad'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="mt-4 space-y-2 text-sm text-slate-600">
                <li>
                  1. {isHi ? 'Safari ke neeche ' : 'Tap the '}
                  <strong className="text-slate-900">Share</strong>
                  {isHi ? ' button par tap karein.' : ' button in Safari.'}
                </li>
                <li>
                  2. {isHi ? 'Neeche scroll karke ' : 'Scroll down and tap '}
                  <strong className="text-slate-900">Add to Home Screen</strong>.
                </li>
                <li>
                  3. {isHi ? 'Iske baad app bina internet ke bhi chalega.' : 'Launch RozFit anytime—even with mobile data OFF.'}
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 min-h-[44px] w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {isHi ? 'Samajh Gaya' : 'Got it'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <p className="text-xs text-slate-500">
      {isHi
        ? 'Browser menu se "Install App" ya "Add to Home Screen" chunein.'
        : 'Use your browser menu → "Add to Home Screen" to install for offline access.'}
    </p>
  );
};

export const OfflineStatusNotice: React.FC<{ language: Language }> = ({ language }) => {
  const isOnline = useOnlineStatus();
  const isHi = language === 'hinglish';

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900"
    >
      <div className="flex items-center gap-2.5">
        <WifiOff className="h-4 w-4 shrink-0 text-amber-700" />
        <span>
          {isHi
            ? 'Mobile data OFF hai — RozFit offline mode mein 100% kaam kar raha hai.'
            : 'Offline Mode — Mobile data is OFF. All daily tasks, tracking, and local alerts continue working.'}
        </span>
      </div>
    </div>
  );
};
