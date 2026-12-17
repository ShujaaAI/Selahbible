import { useCallback, useEffect, useMemo, useState } from 'react';
import { generate365DayPlan, getMovementsForTrack } from '../services/planGenerator';
import {
  BibleTranslation,
  CompletedDayRecord,
  DailyPaceId,
  ExperienceLevel,
  FontSizeOption,
  ReadingProgress,
  ReflectionReaction,
  SavedVerse,
  UserProfile,
} from '../types/reading';

const STORAGE_KEYS = {
  profile: 'selah_user_profile_v1',
  progress: 'selah_reading_progress_v1',
  savedVerses: 'selah_saved_verses_v1',
};

function getTodayDateString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysToDateString(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + deltaDays);
  const ny = dt.getFullYear();
  const nm = String(dt.getMonth() + 1).padStart(2, '0');
  const nd = String(dt.getDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function daysBetweenDateStrings(startStr: string, endStr: string): number {
  const [sy, sm, sd] = startStr.split('-').map(Number);
  const [ey, em, ed] = endStr.split('-').map(Number);
  const startMs = new Date(sy, (sm || 1) - 1, sd || 1).getTime();
  const endMs = new Date(ey, (em || 1) - 1, ed || 1).getTime();
  return Math.round((endMs - startMs) / (1000 * 60 * 60 * 24));
}

const DEFAULT_PROFILE: UserProfile = {
  onboardingCompleted: false,
  experienceLevel: 'beginner',
  dailyPace: 'micro',
  translation: 'NLT',
  fontSize: 'md',
  startedAt: new Date().toISOString(),
};

const DEFAULT_PROGRESS: ReadingProgress = {
  activeDayNumber: 1,
  scheduleStartDate: getTodayDateString(),
  scheduleShiftCount: 0,
  completedDays: {},
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<T>;
    if (typeof fallback === 'object' && fallback !== null && !Array.isArray(fallback)) {
      return { ...fallback, ...parsed } as T;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function makeDayKey(track: ExperienceLevel, dayNumber: number): string {
  return `${track}-day-${dayNumber}`;
}

export function useAppState() {
  const [userProfile, setUserProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [readingProgress, setReadingProgress] = useState<ReadingProgress>(() =>
    readStorage<ReadingProgress>(STORAGE_KEYS.progress, DEFAULT_PROGRESS)
  );
  const [savedVerses, setSavedVerses] = useState<SavedVerse[]>(() =>
    readStorage<SavedVerse[]>(STORAGE_KEYS.savedVerses, [])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.profile, userProfile);
  }, [userProfile]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.progress, readingProgress);
  }, [readingProgress]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.savedVerses, savedVerses);
  }, [savedVerses]);

  const currentTrackDays = useMemo(
    () =>
      generate365DayPlan(userProfile.experienceLevel, userProfile.dailyPace),
    [userProfile.experienceLevel, userProfile.dailyPace]
  );

  const movements = useMemo(
    () => getMovementsForTrack(userProfile.experienceLevel),
    [userProfile.experienceLevel]
  );

  const activeDay = useMemo(() => {
    const clamped = Math.max(1, Math.min(365, readingProgress.activeDayNumber));
    return currentTrackDays[clamped - 1] ?? currentTrackDays[0];
  }, [currentTrackDays, readingProgress.activeDayNumber]);

  const daysReadCount = useMemo(
    () => Object.keys(readingProgress.completedDays).length,
    [readingProgress.completedDays]
  );

  const calendarExpectedDay = useMemo(() => {
    const todayStr = getTodayDateString();
    const anchor = readingProgress.scheduleStartDate || todayStr;
    const elapsed = daysBetweenDateStrings(anchor, todayStr);
    return Math.max(1, Math.min(365, elapsed + 1));
  }, [readingProgress.scheduleStartDate]);

  const daysBehindCalendar = useMemo(
    () => Math.max(0, calendarExpectedDay - readingProgress.activeDayNumber),
    [calendarExpectedDay, readingProgress.activeDayNumber]
  );

  const activeDayKey = makeDayKey(userProfile.experienceLevel, activeDay.dayNumber);
  const activeCompletion = readingProgress.completedDays[activeDayKey];

  const completeOnboarding = useCallback(
    (experienceLevel: ExperienceLevel, dailyPace: DailyPaceId) => {
      const todayStr = getTodayDateString();
      setUserProfile((prev) => ({
        ...prev,
        onboardingCompleted: true,
        experienceLevel,
        dailyPace,
        startedAt: new Date().toISOString(),
      }));
      setReadingProgress((prev) => ({
        ...prev,
        activeDayNumber: 1,
        scheduleStartDate: todayStr,
      }));
    },
    []
  );

  const updateExperienceLevel = useCallback((experienceLevel: ExperienceLevel) => {
    setUserProfile((prev) => ({ ...prev, experienceLevel }));
    setReadingProgress((prev) => ({
      ...prev,
      activeDayNumber: 1,
      scheduleStartDate: getTodayDateString(),
    }));
  }, []);

  const updateDailyPace = useCallback((dailyPace: DailyPaceId) => {
    setUserProfile((prev) => ({ ...prev, dailyPace }));
  }, []);

  const updateTranslation = useCallback((translation: BibleTranslation) => {
    setUserProfile((prev) => ({ ...prev, translation }));
  }, []);

  const cycleFontSize = useCallback((direction: 'smaller' | 'larger') => {
    const order: FontSizeOption[] = ['sm', 'md', 'lg', 'xl'];
    setUserProfile((prev) => {
      const idx = order.indexOf(prev.fontSize);
      const nextIdx =
        direction === 'larger'
          ? Math.min(order.length - 1, idx + 1)
          : Math.max(0, idx - 1);
      return { ...prev, fontSize: order[nextIdx] };
    });
  }, []);

  const setActiveDayNumber = useCallback((dayNumber: number) => {
    setReadingProgress((prev) => ({
      ...prev,
      activeDayNumber: Math.max(1, Math.min(365, dayNumber)),
    }));
  }, []);

  /**
   * Shifts the 365-day calendar anchor forward so today aligns cleanly with
   * the user's current activeDayNumber—eliminating any backlog guilt.
   */
  const shiftScheduleForward = useCallback(() => {
    const todayStr = getTodayDateString();
    setReadingProgress((prev) => {
      const newStart = addDaysToDateString(todayStr, -(prev.activeDayNumber - 1));
      return {
        ...prev,
        scheduleStartDate: newStart,
        scheduleShiftCount: (prev.scheduleShiftCount ?? 0) + 1,
      };
    });
  }, []);

  const saveReaction = useCallback(
    (
      dayNumber: number,
      reaction: ReflectionReaction,
      note?: string,
      referenceOverride?: string
    ) => {
      const day = currentTrackDays[dayNumber - 1];
      if (!day) return;
      const track = userProfile.experienceLevel;
      const key = makeDayKey(track, dayNumber);
      setReadingProgress((prev) => {
        const existing = prev.completedDays[key];
        const nextRecord: CompletedDayRecord = {
          key,
          track,
          dayNumber,
          reference: referenceOverride ?? existing?.reference ?? day.reference,
          title: day.title,
          completedAt: existing?.completedAt ?? new Date().toISOString(),
          reaction,
          note: note !== undefined ? note : existing?.note,
        };
        return {
          ...prev,
          completedDays: {
            ...prev.completedDays,
            [key]: nextRecord,
          },
        };
      });
    },
    [currentTrackDays, userProfile.experienceLevel]
  );

  const completeDay = useCallback(
    (
      dayNumber: number,
      reaction?: ReflectionReaction,
      note?: string,
      referenceOverride?: string
    ) => {
      const day = currentTrackDays[dayNumber - 1];
      if (!day) return;
      const track = userProfile.experienceLevel;
      const key = makeDayKey(track, dayNumber);
      setReadingProgress((prev) => {
        const existing = prev.completedDays[key];
        const record: CompletedDayRecord = {
          key,
          track,
          dayNumber,
          reference: referenceOverride ?? existing?.reference ?? day.reference,
          title: day.title,
          completedAt: existing?.completedAt ?? new Date().toISOString(),
          reaction: reaction ?? existing?.reaction,
          note: note !== undefined ? note : existing?.note,
        };
        return {
          ...prev,
          completedDays: {
            ...prev.completedDays,
            [key]: record,
          },
        };
      });
    },
    [currentTrackDays, userProfile.experienceLevel]
  );

  const toggleSaveVerse = useCallback(
    (params: {
      track: ExperienceLevel;
      dayNumber: number;
      bookId: number;
      chapter: number;
      reference: string;
      verseNumber: number;
      text: string;
    }) => {
      const id = `${params.track}-day-${params.dayNumber}-b${params.bookId}-c${params.chapter}-v${params.verseNumber}`;
      setSavedVerses((prev) => {
        const exists = prev.some((v) => v.id === id);
        if (exists) {
          return prev.filter((v) => v.id !== id);
        }
        const entry: SavedVerse = {
          id,
          track: params.track,
          dayNumber: params.dayNumber,
          reference: params.reference,
          verseNumber: params.verseNumber,
          text: params.text,
          savedAt: new Date().toISOString(),
        };
        return [entry, ...prev];
      });
    },
    []
  );

  const removeSavedVerse = useCallback((id: string) => {
    setSavedVerses((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const resetOnboarding = useCallback(() => {
    setUserProfile({
      ...DEFAULT_PROFILE,
      startedAt: new Date().toISOString(),
    });
    setReadingProgress({
      ...DEFAULT_PROGRESS,
      scheduleStartDate: getTodayDateString(),
    });
    setSavedVerses([]);
  }, []);

  const isVerseSaved = useCallback(
    (
      track: ExperienceLevel,
      dayNumber: number,
      bookId: number,
      chapter: number,
      verseNumber: number
    ) => {
      const id = `${track}-day-${dayNumber}-b${bookId}-c${chapter}-v${verseNumber}`;
      return savedVerses.some((v) => v.id === id);
    },
    [savedVerses]
  );

  return {
    userProfile,
    readingProgress,
    savedVerses,
    currentTrackDays,
    movements,
    activeDay,
    activeCompletion,
    daysReadCount,
    calendarExpectedDay,
    daysBehindCalendar,
    completeOnboarding,
    updateExperienceLevel,
    updateDailyPace,
    updateTranslation,
    cycleFontSize,
    setActiveDayNumber,
    shiftScheduleForward,
    saveReaction,
    completeDay,
    toggleSaveVerse,
    removeSavedVerse,
    resetOnboarding,
    isVerseSaved,
  };
}
