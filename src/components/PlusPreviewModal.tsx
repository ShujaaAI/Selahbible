import { Check, Crown, X } from 'lucide-react';
import { useState } from 'react';
import { PlusFeaturePreview } from '../types/reading';

interface PlusPreviewModalProps {
  feature: PlusFeaturePreview | null;
  onClose: () => void;
}

export function PlusPreviewModal({ feature, onClose }: PlusPreviewModalProps) {
  const [notified, setNotified] = useState(false);

  if (!feature) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1E2421]/45 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plus-modal-title"
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E8E2D9] p-6 sm:p-7 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B6F21] bg-[#C8963E]/12 px-2.5 py-1 rounded-lg">
            <Crown className="w-3.5 h-3.5 text-[#C8963E]" aria-hidden="true" />
            <span>Selah Plus · Coming Soon</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setNotified(false);
              onClose();
            }}
            aria-label="Close Plus preview"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 rounded-full flex items-center justify-center text-[#5A655E] hover:text-[#1E2421] hover:bg-[#FAF8F5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2
          id="plus-modal-title"
          className="font-scripture text-2xl font-semibold text-[#1E2421] mb-2 text-balance"
        >
          {feature.title}
        </h2>
        <p className="text-sm text-[#5A655E] leading-relaxed mb-5">
          {feature.description}
        </p>

        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8E2D9] p-4 mb-6 space-y-2.5">
          <p className="text-xs font-semibold text-[#1E2421]">
            Planned in Upgrade to Plus
          </p>
          <ul className="space-y-2">
            {feature.benefitBullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-[#5A655E] leading-snug"
              >
                <Check
                  className="w-4 h-4 text-[#4A6B53] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-[#737D76] leading-relaxed mb-5">
          Your daily readings, context intros, audio listen mode, and saved verses will always remain free and peaceful.
        </p>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => setNotified(true)}
            disabled={notified}
            className={`w-full min-h-[48px] px-5 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors ${
              notified
                ? 'bg-[#4A6B53] text-white'
                : 'bg-[#1E3A5F] hover:bg-[#172D4A] text-white'
            }`}
          >
            {notified ? (
              <>
                <Check className="w-4 h-4" />
                <span>Interest noted for launch</span>
              </>
            ) : (
              <span>Notify me when Plus is ready</span>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setNotified(false);
              onClose();
            }}
            className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#EFEAE1] border border-[#E8E2D9] text-[#1E2421] font-medium text-sm transition-colors"
          >
            Back to Journey
          </button>
        </div>
      </div>
    </div>
  );
}
