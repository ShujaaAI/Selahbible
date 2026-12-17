import {
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Headphones,
  Minus,
  Pause,
  Plus,
  RefreshCw,
  Square,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BIBLE_TRANSLATIONS,
  PACE_OPTIONS,
  REFLECTION_REACTIONS,
} from '../data/movements';
import { makeDayKey } from '../hooks/useAppState';
import {
  fetchDayScripture,
  getCachedDayScripture,
  LoadedPassageSegment,
} from '../services/bibleApi';
import {
  BibleTranslation,
  CompletedDayRecord,
  DailyReadingPlan,
  ExperienceLevel,
  FontSizeOption,
  ReflectionReaction,
  UserProfile,
} from '../types/reading';
import { EncouragementModal } from './EncouragementModal';

interface TodayViewProps {
  userProfile: UserProfile;
  activeDay: DailyReadingPlan;
  completedDays: Record<string, CompletedDayRecord>;
  daysReadCount: number;
  onSelectDay: (dayNumber: number) => void;
  onOpenJourneyMap: () => void;
  onChangeTranslation: (translation: BibleTranslation) => void;
  onCycleFontSize: (direction: 'smaller' | 'larger') => void;
  onSaveReaction: (
    dayNumber: number,
    reaction: ReflectionReaction,
    note?: string,
    referenceOverride?: string
  ) => void;
  onCompleteDay: (
    dayNumber: number,
    reaction?: ReflectionReaction,
    note?: string,
    referenceOverride?: string
  ) => void;
  onToggleSaveVerse: (params: {
    track: ExperienceLevel;
    dayNumber: number;
    bookId: number;
    chapter: number;
    reference: string;
    verseNumber: number;
    text: string;
  }) => void;
  isVerseSaved: (
    track: ExperienceLevel,
    dayNumber: number,
    bookId: number,
    chapter: number,
    verseNumber: number
  ) => boolean;
}

const FONT_SIZE_CLASSES: Record<FontSizeOption, string> = {
  sm: 'text-[16px] leading-[1.75]',
  md: 'text-[18px] leading-[1.8]',
  lg: 'text-[20px] leading-[1.82]',
  xl: 'text-[22px] leading-[1.85]',
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function ScriptureLoadingSkeleton() {
  return (
    <div className="space-y-4 py-2" aria-busy="true" aria-label="Loading Scripture passage">
      {[88, 96, 74, 92, 82, 68].map((width, index) => (
        <div key={index} className="space-y-2 animate-pulse">
          <div className="h-4 bg-[#EFEAE1] rounded-md" style={{ width: `${width}%` }} />
          <div
            className="h-4 bg-[#F4EFE8] rounded-md"
            style={{ width: `${Math.max(45, width - 26)}%` }}
          />
        </div>
      ))}
    </div>
  );
}

export function TodayView({
  userProfile,
  activeDay,
  completedDays,
  daysReadCount,
  onSelectDay,
  onOpenJourneyMap,
  onChangeTranslation,
  onCycleFontSize,
  onSaveReaction,
  onCompleteDay,
  onToggleSaveVerse,
  isVerseSaved,
}: TodayViewProps) {
  const activeKey = makeDayKey(userProfile.experienceLevel, activeDay.dayNumber);
  const currentCompletion = completedDays[activeKey];

  const [selectedReaction, setSelectedReaction] = useState<ReflectionReaction | undefined>(
    currentCompletion?.reaction
  );
  const [reflectionNote, setReflectionNote] = useState<string>(currentCompletion?.note ?? '');
  const [expandFullChapter, setExpandFullChapter] = useState<boolean>(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  // Live Bolls.life chapter state with localStorage cache & fallback
  const [segments, setSegments] = useState<LoadedPassageSegment[]>(() => {
    const cached = getCachedDayScripture(userProfile.translation, activeDay, false);
    return cached?.segments ?? [];
  });
  const [isLoadingChapter, setIsLoadingChapter] = useState<boolean>(() => {
    return getCachedDayScripture(userProfile.translation, activeDay, false) === null;
  });
  const [dataSource, setDataSource] = useState<'api' | 'cache' | 'fallback'>(() =>
    getCachedDayScripture(userProfile.translation, activeDay, false) ? 'cache' : 'api'
  );
  const [fallbackReason, setFallbackReason] = useState<'offline' | 'restricted' | undefined>(
    undefined
  );

  // Web Speech API audio state
  const [speechStatus, setSpeechStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [speechError, setSpeechError] = useState<string | null>(null);

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    setSelectedReaction(currentCompletion?.reaction);
    setReflectionNote(currentCompletion?.note ?? '');
  }, [activeKey, currentCompletion?.reaction, currentCompletion?.note]);

  useEffect(() => {
    setExpandFullChapter(false);
  }, [activeDay.dayNumber, userProfile.experienceLevel, userProfile.dailyPace]);

  const loadScripture = useCallback(
    (signal?: AbortSignal) => {
      const cached = getCachedDayScripture(
        userProfile.translation,
        activeDay,
        expandFullChapter
      );

      if (cached) {
        setSegments(cached.segments);
        setDataSource('cache');
        setFallbackReason(undefined);
        setIsLoadingChapter(false);
        return;
      }

      setIsLoadingChapter(true);
      setFallbackReason(undefined);

      fetchDayScripture(userProfile.translation, activeDay, expandFullChapter, signal)
        .then((result) => {
          if (signal?.aborted) return;
          setSegments(result.segments);
          setDataSource(result.source);
          setFallbackReason(result.fallbackReason);
          setIsLoadingChapter(false);
        })
        .catch((err) => {
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setSegments([]);
          setDataSource('fallback');
          setFallbackReason('offline');
          setIsLoadingChapter(false);
        });
    },
    [activeDay, expandFullChapter, userProfile.translation]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadScripture(controller.signal);
    return () => controller.abort();
  }, [loadScripture, retryCounter]);

  // Clean up speech when changing day, translation, or unmounting
  useEffect(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeechStatus('idle');
    setSpeechError(null);
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeDay.dayNumber, userProfile.experienceLevel, userProfile.translation, speechSupported]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const paceOption = useMemo(
    () => PACE_OPTIONS.find((p) => p.id === userProfile.dailyPace) ?? PACE_OPTIONS[0],
    [userProfile.dailyPace]
  );

  const translationMeta = useMemo(
    () =>
      BIBLE_TRANSLATIONS.find((t) => t.id === userProfile.translation) ??
      BIBLE_TRANSLATIONS[0],
    [userProfile.translation]
  );

  const loadedVerseCount = useMemo(() => {
    const total = segments.reduce((sum, seg) => sum + seg.verses.length, 0);
    return total > 0 ? total : activeDay.estimatedVerses;
  }, [segments, activeDay.estimatedVerses]);

  const hasSlicedSegment = useMemo(
    () => segments.some((s) => s.isSliced),
    [segments]
  );

  const firstSegment = segments[0];
  const firstVerse = firstSegment?.verses[0];
  const isPassagePrimarySaved =
    firstSegment && firstVerse
      ? isVerseSaved(
          userProfile.experienceLevel,
          activeDay.dayNumber,
          firstSegment.bookId,
          firstSegment.chapter,
          firstVerse.verse
        )
      : false;

  const targetGoalMinutes = 15;
  const paceProgressPercent = Math.min(
    100,
    Math.round((activeDay.estimatedMinutes / targetGoalMinutes) * 100)
  );

  const handleToggleAudio = () => {
    if (!speechSupported) {
      setSpeechError('Audio reading is not supported in this browser.');
      return;
    }

    const totalVerses = segments.reduce((sum, seg) => sum + seg.verses.length, 0);
    if (isLoadingChapter || totalVerses === 0) return;

    if (speechStatus === 'playing') {
      window.speechSynthesis.pause();
      setSpeechStatus('paused');
      return;
    }

    if (speechStatus === 'paused') {
      window.speechSynthesis.resume();
      setSpeechStatus('playing');
      return;
    }

    window.speechSynthesis.cancel();
    const spokenBody = segments
      .map((seg) => `${seg.reference}. ${seg.verses.map((v) => v.text).join(' ')}`)
      .join(' ');
    const spokenText = `${activeDay.title}. ${spokenBody}`;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.rate = 0.92;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeechStatus('idle');
    utterance.onerror = () => {
      setSpeechStatus('idle');
      setSpeechError('Unable to play audio in this browser.');
    };

    setSpeechError(null);
    setSpeechStatus('playing');
    window.speechSynthesis.speak(utterance);
  };

  const handleStopAudio = () => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeechStatus('idle');
  };

  const handleReactionTap = (reaction: ReflectionReaction) => {
    setSelectedReaction(reaction);
    if (currentCompletion) {
      onSaveReaction(activeDay.dayNumber, reaction, reflectionNote, activeDay.reference);
    }
  };

  const handleVerseBookmark = (
    bookId: number,
    chapter: number,
    bookName: string,
    verseNumber: number,
    text: string
  ) => {
    const alreadySaved = isVerseSaved(
      userProfile.experienceLevel,
      activeDay.dayNumber,
      bookId,
      chapter,
      verseNumber
    );
    onToggleSaveVerse({
      track: userProfile.experienceLevel,
      dayNumber: activeDay.dayNumber,
      bookId,
      chapter,
      reference: `${bookName} ${chapter}`,
      verseNumber,
      text,
    });
    setToastMessage(
      alreadySaved ? `Removed verse ${verseNumber} from Saved` : `Saved verse ${verseNumber} to Saved`
    );
  };

  const handleCompleteClick = () => {
    onCompleteDay(
      activeDay.dayNumber,
      selectedReaction,
      reflectionNote.trim() || undefined,
      activeDay.reference
    );
    setModalOpen(true);
  };

  const isCompletedToday = Boolean(currentCompletion);
  const hasNextDay = activeDay.dayNumber < 365;
  const hasAnyVersesLoaded = segments.some((s) => s.verses.length > 0);

  return (
    <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
      {/* Left / Main Reading Column */}
      <div className="lg:col-span-7 space-y-5">
        {/* Top Greeting, Day X of 365, Movement Label & Supportive Counter */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#5A655E] tabular-nums">
              <span className="text-[#1E3A5F] font-semibold">
                Day {activeDay.dayNumber} of 365
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeDay.movementLabel}</span>
            </div>

            <div className="text-xs sm:text-sm font-medium text-[#4A6B53] tabular-nums">
              {daysReadCount} {daysReadCount === 1 ? 'Day Read' : 'Days Read'}
            </div>
          </div>

          <div>
            <h1 className="font-scripture text-2xl sm:text-3xl font-semibold text-[#1E2421] leading-snug text-balance">
              {getGreeting()}. Take {activeDay.estimatedMinutes} quiet minutes.
            </h1>
            <p className="text-sm font-medium text-[#4A6B53] mt-1.5 tabular-nums">
              Today’s Pace: {activeDay.estimatedMinutes} Mins · {activeDay.reference}
            </p>
          </div>

          {/* 365-Day Stepper + Map Shortcut */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelectDay(activeDay.dayNumber - 1)}
                disabled={activeDay.dayNumber <= 1}
                aria-label="Previous reading day"
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white border border-[#E8E2D9] text-[#1E2421] disabled:opacity-35 hover:border-[#C8BEB0] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#E8E2D9] flex items-center gap-2 text-xs font-semibold text-[#1E2421] tabular-nums">
                {isCompletedToday && (
                  <Check className="w-3.5 h-3.5 text-[#4A6B53]" aria-hidden="true" />
                )}
                <span>Day {activeDay.dayNumber}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectDay(activeDay.dayNumber + 1)}
                disabled={activeDay.dayNumber >= 365}
                aria-label="Next reading day"
                className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white border border-[#E8E2D9] text-[#1E2421] disabled:opacity-35 hover:border-[#C8BEB0] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenJourneyMap}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#E8E2D9] hover:border-[#1E3A5F] text-xs font-medium text-[#1E3A5F] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>8-Movement Map</span>
            </button>
          </div>
        </header>

        {/* Mobile Context Primer */}
        <div className="lg:hidden rounded-2xl bg-[#F4EFE8] border border-[#E8E2D9] p-4 sm:p-5">
          <p className="text-xs font-semibold tracking-wide text-[#4A6B53] mb-1.5">
            Before You Read
          </p>
          <p className="text-sm text-[#1E2421] leading-relaxed">
            {activeDay.contextPrimer}
          </p>
        </div>

        {/* Scripture Reader Card */}
        <article className="bg-white rounded-3xl border border-[#E8E2D9] p-5 sm:p-7 shadow-[0_1px_3px_rgba(30,36,33,0.03)]">
          {/* Reader Header & Controls */}
          <div className="flex flex-col gap-4 pb-5 mb-5 border-b border-[#E8E2D9]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#5A655E] mb-1 tabular-nums">
                  {activeDay.reference} ·{' '}
                  {dataSource === 'fallback'
                    ? 'World English Bible (Fallback)'
                    : translationMeta.fullName}
                </p>
                <h2 className="font-scripture text-xl sm:text-2xl font-semibold text-[#1E2421] text-balance">
                  {activeDay.title}
                </h2>
              </div>

              {/* Subtle Translation Selector Pill (NLT or NIV) */}
              <div
                className="inline-flex items-center p-1 rounded-full bg-[#FAF8F5] border border-[#E8E2D9]"
                role="group"
                aria-label="Bible translation"
              >
                {BIBLE_TRANSLATIONS.map((t) => {
                  const selected = userProfile.translation === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onChangeTranslation(t.id)}
                      aria-pressed={selected}
                      title={t.fullName}
                      className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-[#1E3A5F] text-white'
                          : 'text-[#5A655E] hover:text-[#1E2421]'
                      }`}
                    >
                      {t.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {/* Audio Listen Controls */}
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  disabled={isLoadingChapter || !hasAnyVersesLoaded}
                  aria-label={
                    speechStatus === 'playing'
                      ? 'Pause audio reading'
                      : speechStatus === 'paused'
                        ? 'Resume audio reading'
                        : 'Listen to passage'
                  }
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 ${
                    speechStatus !== 'idle'
                      ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                      : 'bg-[#FAF8F5] text-[#1E2421] border-[#E8E2D9] hover:border-[#C8BEB0]'
                  }`}
                >
                  {speechStatus === 'playing' ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : speechStatus === 'paused' ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Headphones className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </>
                  )}
                </button>

                {speechStatus !== 'idle' && (
                  <button
                    type="button"
                    onClick={handleStopAudio}
                    aria-label="Stop audio reading"
                    className="min-h-[44px] min-w-[44px] rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] text-[#5A655E] hover:text-[#1E2421] flex items-center justify-center transition-colors"
                  >
                    <Square className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Font Size A- / A+ */}
                <div
                  className="flex items-center rounded-xl border border-[#E8E2D9] bg-[#FAF8F5]"
                  role="group"
                  aria-label="Adjust reading text size"
                >
                  <button
                    type="button"
                    onClick={() => onCycleFontSize('smaller')}
                    disabled={userProfile.fontSize === 'sm'}
                    aria-label="Decrease text size"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center text-xs font-semibold text-[#1E2421] disabled:opacity-35 hover:bg-[#EFEAE1] rounded-l-xl transition-colors"
                  >
                    <span className="flex items-center">
                      A<Minus className="w-3 h-3" />
                    </span>
                  </button>
                  <div className="w-px h-5 bg-[#E8E2D9]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => onCycleFontSize('larger')}
                    disabled={userProfile.fontSize === 'xl'}
                    aria-label="Increase text size"
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center text-xs font-semibold text-[#1E2421] disabled:opacity-35 hover:bg-[#EFEAE1] rounded-r-xl transition-colors"
                  >
                    <span className="flex items-center">
                      A<Plus className="w-3 h-3" />
                    </span>
                  </button>
                </div>

                {/* Passage Quick Bookmark */}
                {firstSegment && firstVerse && !isLoadingChapter && (
                  <button
                    type="button"
                    onClick={() =>
                      handleVerseBookmark(
                        firstSegment.bookId,
                        firstSegment.chapter,
                        firstSegment.bookName,
                        firstVerse.verse,
                        firstVerse.text
                      )
                    }
                    aria-label={
                      isPassagePrimarySaved
                        ? 'Remove passage bookmark'
                        : 'Bookmark opening verse'
                    }
                    className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center transition-colors ${
                      isPassagePrimarySaved
                        ? 'bg-[#C8963E]/12 border-[#C8963E]/40 text-[#9B6F21]'
                        : 'bg-[#FAF8F5] border-[#E8E2D9] text-[#5A655E] hover:text-[#1E2421]'
                    }`}
                  >
                    {isPassagePrimarySaved ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                )}
              </div>

              <span className="text-[11px] font-medium text-[#737D76] tabular-nums">
                {activeDay.passages.length === 1
                  ? '1 passage'
                  : `${activeDay.passages.length} chapters`}
              </span>
            </div>
          </div>

          {/* Graceful Offline or Publisher-Restriction Fallback Notice */}
          {!isLoadingChapter && dataSource === 'fallback' && (
            <div className="mb-5 rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#5A655E]">
              <WifiOff className="w-4 h-4 text-[#C8963E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5 flex-1">
                <p className="leading-relaxed">
                  {fallbackReason === 'restricted'
                    ? 'NIV is unavailable on the public Bolls.life API due to publisher licensing. Switch to NLT above for live Bible text across all 365 days.'
                    : 'Unable to reach Bolls.life right now—showing cached/built-in text where available.'}
                </p>
                {!hasAnyVersesLoaded && (
                  <button
                    type="button"
                    onClick={() => setRetryCounter((c) => c + 1)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1E3A5F] hover:underline"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry loading chapter</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {speechError && (
            <p className="text-xs text-[#9B6F21] bg-[#C8963E]/10 rounded-xl px-3.5 py-2.5 mb-4">
              {speechError}
            </p>
          )}

          {/* Scripture Content or Loading Skeleton */}
          {isLoadingChapter ? (
            <ScriptureLoadingSkeleton />
          ) : !hasAnyVersesLoaded ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm text-[#5A655E]">
                Connect to the internet once to download and cache {activeDay.reference} for offline reading.
              </p>
              <button
                type="button"
                onClick={() => setRetryCounter((c) => c + 1)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#1E3A5F] text-white text-xs font-medium inline-flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Try Again</span>
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {segments.map((segment, segIdx) => (
                <div
                  key={`${segment.bookId}-${segment.chapter}`}
                  className={segIdx > 0 ? 'pt-6 border-t border-[#E8E2D9]' : ''}
                >
                  {segments.length > 1 && (
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-xs font-semibold text-[#4A6B53] tabular-nums">
                        {segment.bookName} Chapter {segment.chapter}
                      </h3>
                      <span className="text-[11px] font-medium text-[#737D76] tabular-nums">
                        {segment.reference}
                      </span>
                    </div>
                  )}

                  <div
                    className={`font-scripture text-[#1E2421] space-y-3.5 ${FONT_SIZE_CLASSES[userProfile.fontSize]}`}
                  >
                    {segment.verses.map((v) => {
                      const saved = isVerseSaved(
                        userProfile.experienceLevel,
                        activeDay.dayNumber,
                        segment.bookId,
                        segment.chapter,
                        v.verse
                      );
                      return (
                        <div
                          key={`${segment.chapter}-${v.verse}`}
                          className={`group rounded-xl -mx-2.5 px-2.5 py-1.5 transition-colors ${
                            saved ? 'bg-[#C8963E]/8' : 'hover:bg-[#FAF8F5]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="flex-1">
                              <sup className="font-sans text-[11px] font-semibold text-[#5A655E] mr-1.5 tabular-nums select-none">
                                {v.verse}
                              </sup>
                              <span>{v.text}</span>
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                handleVerseBookmark(
                                  segment.bookId,
                                  segment.chapter,
                                  segment.bookName,
                                  v.verse,
                                  v.text
                                )
                              }
                              aria-label={
                                saved ? `Unsave verse ${v.verse}` : `Save verse ${v.verse}`
                              }
                              className={`min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center shrink-0 transition-opacity ${
                                saved
                                  ? 'text-[#C8963E] opacity-100'
                                  : 'text-[#8B948E] opacity-60 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:text-[#1E3A5F]'
                              }`}
                            >
                              {saved ? (
                                <BookmarkCheck className="w-4 h-4" />
                              ) : (
                                <Bookmark className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Optional Full Chapter Expand during early ramp-up */}
          {!isLoadingChapter && (hasSlicedSegment || expandFullChapter) && firstSegment && (
            <div className="mt-6 pt-5 border-t border-[#E8E2D9]">
              <button
                type="button"
                onClick={() => setExpandFullChapter((prev) => !prev)}
                className="w-full min-h-[44px] flex items-center justify-between text-left text-xs font-medium text-[#1E3A5F] hover:text-[#172D4A] transition-colors"
              >
                <span>
                  {expandFullChapter
                    ? `Return to ${activeDay.estimatedMinutes}-minute ramp-up slice`
                    : `Keep reading full chapter (${firstSegment.fullChapterCount} verses total)`}
                </span>
                {expandFullChapter ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          )}

          <p className="mt-6 pt-4 border-t border-[#F0EBE3] text-xs text-[#737D76]">
            Tip: Tap the bookmark icon beside any verse to keep it in your Saved tab.
          </p>
        </article>
      </div>

      {/* Right / Companion Column */}
      <aside className="lg:col-span-5 space-y-5 lg:sticky lg:top-20">
        {/* Progressive Pace Bar */}
        <section className="bg-white rounded-2xl border border-[#E8E2D9] p-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-sm font-semibold text-[#1E2421] tabular-nums">
              Today’s Pace: {activeDay.estimatedMinutes} Mins · ~{loadedVerseCount} Verses
            </span>
            <span className="text-xs font-medium text-[#5A655E] tabular-nums">
              {paceOption.label}
            </span>
          </div>
          <div className="h-2 w-full bg-[#EFEAE1] rounded-full overflow-hidden mb-2.5">
            <div
              className="h-full bg-[#4A6B53] rounded-full transition-all duration-300"
              style={{ width: `${paceProgressPercent}%` }}
            />
          </div>
          <p className="text-xs text-[#5A655E] leading-relaxed">
            {userProfile.experienceLevel === 'beginner' && activeDay.dayNumber <= 14
              ? 'Foundation Bridge (Days 1–14): Building a calm daily anchor before stepping into Genesis on Day 15.'
              : 'Gradual 365-day ramp-up—scaling smoothly toward ~15 mins/day to finish all 66 books in a year.'}
          </p>
        </section>

        {/* Desktop Context Primer */}
        <section className="hidden lg:block rounded-2xl bg-[#F4EFE8] border border-[#E8E2D9] p-5">
          <p className="text-xs font-semibold tracking-wide text-[#4A6B53] mb-1.5">
            Before You Read
          </p>
          <p className="text-sm text-[#1E2421] leading-relaxed">
            {activeDay.contextPrimer}
          </p>
        </section>

        {/* 1-Tap Reflection & Completion */}
        <section className="bg-white rounded-2xl border border-[#E8E2D9] p-5 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[#1E2421]">
              How did this passage speak to you?
            </h3>
            <p className="text-xs text-[#5A655E] mt-0.5">
              One tap to notice what stayed with you today.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Reflection reaction">
            {REFLECTION_REACTIONS.map((reaction) => {
              const isSelected = selectedReaction === reaction;
              return (
                <button
                  key={reaction}
                  type="button"
                  onClick={() => handleReactionTap(reaction)}
                  aria-pressed={isSelected}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                    isSelected
                      ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                      : 'bg-[#FAF8F5] text-[#1E2421] border-[#E8E2D9] hover:border-[#C8BEB0]'
                  }`}
                >
                  {reaction}
                </button>
              );
            })}
          </div>

          <div>
            <label htmlFor="reflection-note" className="sr-only">
              Optional reflection note
            </label>
            <textarea
              id="reflection-note"
              rows={2}
              value={reflectionNote}
              onChange={(e) => setReflectionNote(e.target.value)}
              placeholder="Add a quiet thought (optional)..."
              className="w-full rounded-xl bg-[#FAF8F5] border border-[#E8E2D9] px-3.5 py-2.5 text-sm text-[#1E2421] placeholder:text-[#8B948E] focus:outline-none focus:border-[#1E3A5F] resize-none"
            />
          </div>

          <button
            type="button"
            onClick={handleCompleteClick}
            className={`w-full min-h-[48px] px-5 py-3.5 rounded-xl font-medium text-sm sm:text-base flex items-center justify-center gap-2 transition-all active:scale-[0.99] ${
              isCompletedToday
                ? 'bg-[#4A6B53] hover:bg-[#3F5C47] text-white'
                : 'bg-[#1E3A5F] hover:bg-[#172D4A] text-white'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>
              {isCompletedToday ? 'Completed Today · Read Again' : 'Complete Today’s Reading'}
            </span>
          </button>
        </section>
      </aside>

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-xl bg-[#1E2421] text-white text-xs font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      {/* Calm Encouragement Modal */}
      <EncouragementModal
        isOpen={modalOpen}
        day={activeDay}
        reference={activeDay.reference}
        daysReadCount={daysReadCount}
        selectedReaction={selectedReaction}
        hasNextDay={hasNextDay}
        onClose={() => setModalOpen(false)}
        onGoToNextDay={() => {
          setModalOpen(false);
          onSelectDay(activeDay.dayNumber + 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
