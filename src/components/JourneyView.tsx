import {
  ArrowDownCircle,
  CalendarSync,
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  Headphones,
  Lock,
  Map as MapIcon,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import {
  createMovementPlusPreview,
  TRACK_METADATA,
} from '../data/movements';
import { makeDayKey } from '../hooks/useAppState';
import {
  CompletedDayRecord,
  DailyReadingPlan,
  MovementDefinition,
  MovementNumber,
  PlusFeaturePreview,
  UserProfile,
} from '../types/reading';
import { PlusPreviewModal } from './PlusPreviewModal';

interface JourneyViewProps {
  userProfile: UserProfile;
  days: DailyReadingPlan[];
  movements: MovementDefinition[];
  activeDayNumber: number;
  completedDays: Record<string, CompletedDayRecord>;
  daysReadCount: number;
  daysBehindCalendar: number;
  scheduleShiftCount: number;
  onShiftScheduleForward: () => void;
  onOpenDay: (dayNumber: number) => void;
}

export function JourneyView({
  userProfile,
  days,
  movements,
  activeDayNumber,
  completedDays,
  daysReadCount,
  daysBehindCalendar,
  scheduleShiftCount,
  onShiftScheduleForward,
  onOpenDay,
}: JourneyViewProps) {
  const activeDay = days[activeDayNumber - 1] ?? days[0];
  const activeMovementId = activeDay.movementId;

  const [expandedMovements, setExpandedMovements] = useState<Record<number, boolean>>(() => ({
    [activeMovementId]: true,
  }));
  const [selectedPlusFeature, setSelectedPlusFeature] =
    useState<PlusFeaturePreview | null>(null);
  const [shiftFeedback, setShiftFeedback] = useState<string | null>(null);

  const movementRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const trackMeta = TRACK_METADATA[userProfile.experienceLevel];
  const yearPercent = Math.min(100, Math.round((daysReadCount / 365) * 100));

  const daysByMovement = useMemo(() => {
    const grouped: Record<number, DailyReadingPlan[]> = {};
    for (const m of movements) {
      grouped[m.id] = [];
    }
    for (const d of days) {
      if (!grouped[d.movementId]) grouped[d.movementId] = [];
      grouped[d.movementId].push(d);
    }
    return grouped;
  }, [days, movements]);

  const toggleMovementExpand = (movementId: MovementNumber) => {
    setExpandedMovements((prev) => ({
      ...prev,
      [movementId]: !prev[movementId],
    }));
  };

  const handleJumpToToday = () => {
    setExpandedMovements((prev) => ({
      ...prev,
      [activeMovementId]: true,
    }));
    const targetEl = movementRefs.current[activeMovementId];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleShiftSchedule = () => {
    onShiftScheduleForward();
    setShiftFeedback(
      `Schedule shifted forward cleanly—today is anchored at Day ${activeDayNumber} with zero catch-up backlog.`
    );
  };

  return (
    <div className="space-y-6 pb-14">
      {/* Header & No-Guilt Pace Adjuster */}
      <header className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#4A6B53] mb-1 tabular-nums">
              {trackMeta.label} · {daysReadCount} / 365 Days Completed ({yearPercent}%)
            </p>
            <h1 className="font-scripture text-2xl sm:text-3xl font-semibold text-[#1E2421] text-balance">
              Bible Reading Map: 8 Narrative Movements
            </h1>
            <p className="text-sm text-[#5A655E] mt-1.5 leading-relaxed max-w-2xl">
              Walk the whole story from Genesis to Revelation in 365 days—starting gently and building sustainably.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenDay(activeDayNumber)}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1E3A5F] hover:bg-[#172D4A] text-white text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 self-start lg:self-auto transition-colors"
          >
            Continue Day {activeDayNumber}
          </button>
        </div>

        {/* Overall 365-Day Progress + Graceful Catch-Up Card */}
        <section
          aria-label="Schedule pace adjuster"
          className="bg-white rounded-3xl border border-[#E8E2D9] p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium text-[#5A655E] tabular-nums">
              <span>Full-Year Progress</span>
              <span>{daysReadCount} of 365 Days</span>
            </div>
            <div className="h-2 w-full bg-[#EFEAE1] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#4A6B53] rounded-full transition-all duration-300"
                style={{ width: `${Math.max(daysReadCount > 0 ? 2 : 0, yearPercent)}%` }}
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[#F0EBE3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#1E2421]">
                No-Guilt Pace Adjuster
              </p>
              <p className="text-xs text-[#5A655E] leading-relaxed">
                {daysBehindCalendar > 0
                  ? `You’re ${daysBehindCalendar} ${daysBehindCalendar === 1 ? 'day' : 'days'} behind the calendar—shift forward anytime instead of cramming chapters.`
                  : scheduleShiftCount > 0
                    ? `Schedule is freshly anchored on Day ${activeDayNumber}. Missed days never pile up here.`
                    : 'Missed a few days? Shift your 365-day calendar forward so today stays light and doable.'}
              </p>
            </div>

            <button
              type="button"
              onClick={handleShiftSchedule}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#EFEAE1] border border-[#E8E2D9] text-xs font-semibold text-[#1E3A5F] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <CalendarSync className="w-4 h-4" aria-hidden="true" />
              <span>Shift Schedule Forward (No Guilt)</span>
            </button>
          </div>

          {shiftFeedback && (
            <p
              role="status"
              className="text-xs font-medium text-[#4A6B53] bg-[#4A6B53]/10 rounded-xl px-3.5 py-2.5"
            >
              {shiftFeedback}
            </p>
          )}
        </section>
      </header>

      {/* Visual Vertical Pathway Map */}
      <div className="relative pl-6 sm:pl-9 space-y-5">
        {/* Vertical Spine */}
        <div
          className="absolute left-[11px] sm:left-[17px] top-6 bottom-6 w-0.5 bg-[#E2DBD0]"
          aria-hidden="true"
        />

        {movements.map((movement) => {
          const movementDays = daysByMovement[movement.id] ?? [];
          const range =
            userProfile.experienceLevel === 'beginner'
              ? movement.beginnerRange
              : movement.returningRange;
          const totalInMovement = movementDays.length;
          const completedInMovement = movementDays.filter((d) =>
            Boolean(completedDays[makeDayKey(userProfile.experienceLevel, d.dayNumber)])
          ).length;
          const progressPct =
            totalInMovement > 0
              ? Math.round((completedInMovement / totalInMovement) * 100)
              : 0;

          const isCurrentMovement = activeMovementId === movement.id;
          const isCompletedMovement =
            totalInMovement > 0 && completedInMovement === totalInMovement;
          const isExpanded = Boolean(expandedMovements[movement.id]);

          return (
            <div
              key={movement.id}
              ref={(el) => {
                movementRefs.current[movement.id] = el;
              }}
              className="relative"
            >
              {/* Pathway Node Dot */}
              <span
                className={`absolute -left-6 sm:-left-9 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center text-xs font-semibold tabular-nums transition-colors ${
                  isCompletedMovement
                    ? 'bg-[#4A6B53] border-[#4A6B53] text-white'
                    : isCurrentMovement
                      ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white ring-4 ring-[#1E3A5F]/15'
                      : 'bg-[#FAF8F5] border-[#CFC7BB] text-[#5A655E]'
                }`}
                aria-hidden="true"
              >
                {isCompletedMovement ? (
                  <Check className="w-3.5 h-3.5" />
                ) : movement.id === 0 ? (
                  '★'
                ) : (
                  movement.id
                )}
              </span>

              {/* Movement Card */}
              <section
                aria-label={`${movement.badge}: ${movement.title}`}
                className={`bg-white rounded-3xl border p-5 sm:p-6 transition-all ${
                  isCurrentMovement
                    ? 'border-[#1E3A5F] ring-1 ring-[#1E3A5F]/20 shadow-sm'
                    : 'border-[#E8E2D9]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5A655E] mb-1 tabular-nums">
                      <span
                        className={
                          isCurrentMovement
                            ? 'text-[#1E3A5F] font-semibold'
                            : 'text-[#4A6B53] font-semibold'
                        }
                      >
                        {movement.badge}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Days {range.start}–{range.end}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{movement.booksCovered}</span>
                    </div>

                    <h2 className="font-scripture text-lg sm:text-xl font-semibold text-[#1E2421]">
                      {movement.title}
                    </h2>
                  </div>

                  <div className="text-xs font-semibold text-[#4A6B53] tabular-nums whitespace-nowrap shrink-0">
                    {completedInMovement} / {totalInMovement} Days
                  </div>
                </div>

                <p className="text-sm text-[#5A655E] leading-relaxed mb-4">
                  {movement.summary}
                </p>

                {/* Visual Progress Bar */}
                <div className="h-2 w-full bg-[#EFEAE1] rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-[#4A6B53] rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {/* Plus Enrichment Hooks + Expand Nodes Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#F0EBE3]">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPlusFeature(
                          createMovementPlusPreview(movement, 'audio')
                        )
                      }
                      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F3ECE0] border border-[#E8E2D9] text-xs font-medium text-[#1E2421] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Headphones className="w-3.5 h-3.5 text-[#5A655E]" aria-hidden="true" />
                      <span>Movement Audio Overview</span>
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#C8963E]/15 text-[#9B6F21] text-[10px] font-semibold">
                        <Crown className="w-2.5 h-2.5 text-[#C8963E]" aria-hidden="true" />
                        Plus
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPlusFeature(
                          createMovementPlusPreview(movement, 'map')
                        )
                      }
                      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#F3ECE0] border border-[#E8E2D9] text-xs font-medium text-[#1E2421] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <MapIcon className="w-3.5 h-3.5 text-[#5A655E]" aria-hidden="true" />
                      <span>Historical Map & Timeline</span>
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#C8963E]/15 text-[#9B6F21] text-[10px] font-semibold">
                        <Lock className="w-2.5 h-2.5 text-[#C8963E]" aria-hidden="true" />
                        Plus
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleMovementExpand(movement.id)}
                    aria-expanded={isExpanded}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#1E3A5F] hover:bg-[#FAF8F5] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {isExpanded
                        ? 'Hide Days'
                        : `Explore Days ${range.start}–${range.end}`}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Expandable Day Nodes */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[#E8E2D9] space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#5A655E]">
                      <span>Tap any day to open its reading</span>
                      {isCurrentMovement && (
                        <span className="font-semibold text-[#1E3A5F] tabular-nums">
                          Active: Day {activeDayNumber} ({activeDay.reference})
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                      {movementDays.map((dayItem) => {
                        const key = makeDayKey(
                          userProfile.experienceLevel,
                          dayItem.dayNumber
                        );
                        const done = Boolean(completedDays[key]);
                        const isActive = dayItem.dayNumber === activeDayNumber;

                        return (
                          <button
                            key={dayItem.dayNumber}
                            type="button"
                            onClick={() => onOpenDay(dayItem.dayNumber)}
                            title={`Day ${dayItem.dayNumber}: ${dayItem.reference}`}
                            className={`min-h-[54px] px-3 py-2 rounded-xl border text-left flex flex-col justify-between transition-all ${
                              isActive
                                ? 'bg-[#1E3A5F] text-white border-[#1E3A5F] ring-2 ring-[#1E3A5F]/20'
                                : done
                                  ? 'bg-[#4A6B53]/10 text-[#4A6B53] border-[#4A6B53]/30 hover:bg-[#4A6B53]/18'
                                  : 'bg-[#FAF8F5] text-[#1E2421] border-[#E8E2D9] hover:border-[#1E3A5F]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 w-full">
                              <span className="text-[11px] font-semibold tabular-nums">
                                Day {dayItem.dayNumber}
                              </span>
                              {done ? (
                                <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                              ) : (
                                <span
                                  className={`text-[10px] tabular-nums ${
                                    isActive ? 'text-white/75' : 'text-[#737D76]'
                                  }`}
                                >
                                  {dayItem.estimatedMinutes}m
                                </span>
                              )}
                            </div>
                            <span
                              className={`text-xs font-medium truncate w-full ${
                                isActive
                                  ? 'text-white/95'
                                  : done
                                    ? 'text-[#395541]'
                                    : 'text-[#5A655E]'
                              }`}
                            >
                              {dayItem.reference}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            </div>
          );
        })}
      </div>

      {/* Floating "Jump to Today" Pill */}
      <button
        type="button"
        onClick={handleJumpToToday}
        className="fixed bottom-20 lg:bottom-8 right-4 sm:right-8 z-30 min-h-[44px] px-4 py-2.5 rounded-full bg-[#1E3A5F] hover:bg-[#172D4A] text-white text-xs sm:text-sm font-medium shadow-lg flex items-center gap-2 transition-transform active:scale-[0.98]"
      >
        <ArrowDownCircle className="w-4 h-4" aria-hidden="true" />
        <span className="tabular-nums">Jump to Today · Day {activeDayNumber}</span>
      </button>

      <PlusPreviewModal
        feature={selectedPlusFeature}
        onClose={() => setSelectedPlusFeature(null)}
      />
    </div>
  );
}
