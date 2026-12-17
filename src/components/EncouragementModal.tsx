import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { DailyReadingPlan, ReflectionReaction } from '../types/reading';

interface EncouragementModalProps {
  isOpen: boolean;
  day: DailyReadingPlan;
  reference: string;
  daysReadCount: number;
  selectedReaction?: ReflectionReaction;
  hasNextDay: boolean;
  onClose: () => void;
  onGoToNextDay: () => void;
}

export function EncouragementModal({
  isOpen,
  day,
  reference,
  daysReadCount,
  selectedReaction,
  hasNextDay,
  onClose,
  onGoToNextDay,
}: EncouragementModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1E2421]/45 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="encouragement-modal-title"
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E8E2D9] p-6 sm:p-7 shadow-xl">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-[#4A6B53]/12 text-[#4A6B53] flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close encouragement dialog"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 rounded-full flex items-center justify-center text-[#5A655E] hover:text-[#1E2421] hover:bg-[#FAF8F5] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs font-medium text-[#4A6B53] mb-1.5 tabular-nums">
          Day {day.dayNumber} of 365 Complete · {reference}
        </p>
        <h2
          id="encouragement-modal-title"
          className="font-scripture text-2xl font-semibold text-[#1E2421] mb-3 text-balance"
        >
          Well done showing up today
        </h2>
        <p className="text-sm sm:text-base text-[#5A655E] leading-relaxed mb-5">
          {day.encouragementNote}
        </p>

        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8E2D9] p-4 mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#5A655E] mb-0.5">Habit Rhythm</p>
            <p className="text-lg font-semibold text-[#1E2421] tabular-nums">
              {daysReadCount} {daysReadCount === 1 ? 'Day Read' : 'Days Read'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#5A655E] mb-0.5">Reflection</p>
            <p className="text-sm font-medium text-[#C8963E] flex items-center justify-end gap-1">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{selectedReaction ?? 'Quietly received'}</span>
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {hasNextDay && (
            <button
              type="button"
              onClick={onGoToNextDay}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#1E3A5F] hover:bg-[#172D4A] text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Preview Day {day.dayNumber + 1}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={`w-full min-h-[48px] px-5 py-3 rounded-xl font-medium text-sm transition-colors ${
              hasNextDay
                ? 'bg-[#FAF8F5] hover:bg-[#EFEAE1] text-[#1E2421] border border-[#E8E2D9]'
                : 'bg-[#1E3A5F] hover:bg-[#172D4A] text-white'
            }`}
          >
            Rest here for today
          </button>
        </div>
      </div>
    </div>
  );
}
