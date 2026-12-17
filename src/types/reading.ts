export type ExperienceLevel = 'beginner' | 'returning';

export type DailyPaceId = 'micro' | 'steady' | 'deep';

export type BibleTranslation = 'NLT' | 'NIV';

export type FontSizeOption = 'sm' | 'md' | 'lg' | 'xl';

export type ReflectionReaction =
  | 'Peaceful'
  | 'Encouraging'
  | 'Challenging'
  | 'Have a question';

export type AppTab = 'today' | 'journey' | 'saved' | 'profile';

export type MovementNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface ScriptureVerse {
  verse: number;
  text: string;
}

export interface BibleBookMeta {
  bookId: number;
  name: string;
  chapters: number;
  movementId: Exclude<MovementNumber, 0>;
  summary: string;
}

export interface PassageSegment {
  bookId: number;
  bookName: string;
  chapter: number;
  /** Optional verse slice limit (e.g. 8 or 16 during early ramp-up); null = full chapter */
  verseLimit: number | null;
}

export interface DailyReadingPlan {
  dayNumber: number; // 1..365
  weekNumber: number; // 1..53
  movementId: MovementNumber;
  movementLabel: string;
  title: string;
  reference: string;
  passages: PassageSegment[];
  estimatedMinutes: number;
  estimatedVerses: number;
  contextPrimer: string;
  encouragementNote: string;
  fallbackVerses?: ScriptureVerse[];
}

export interface MovementDefinition {
  id: MovementNumber;
  badge: string;
  title: string;
  booksCovered: string;
  summary: string;
  returningRange: { start: number; end: number };
  beginnerRange: { start: number; end: number };
  plusAudioTitle: string;
  plusMapTitle: string;
}

export interface TrackMetadata {
  id: ExperienceLevel;
  label: string;
  subtitle: string;
  description: string;
  booksSummary: string;
}

export interface PaceOption {
  id: DailyPaceId;
  label: string;
  minutesPerDay: number;
  verseLimit: number | null;
  volumeSummary: string;
  description: string;
}

export interface PlusFeaturePreview {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefitBullets: string[];
  category: string;
}

export interface CompletedDayRecord {
  key: string; // e.g. "beginner-day-1"
  track: ExperienceLevel;
  dayNumber: number;
  reference: string;
  title: string;
  completedAt: string;
  reaction?: ReflectionReaction;
  note?: string;
}

export interface SavedVerse {
  id: string; // e.g. "beginner-day-1-b43-c1-v5"
  track: ExperienceLevel;
  dayNumber: number;
  reference: string;
  verseNumber: number;
  text: string;
  savedAt: string;
}

export interface UserProfile {
  onboardingCompleted: boolean;
  experienceLevel: ExperienceLevel;
  dailyPace: DailyPaceId;
  translation: BibleTranslation;
  fontSize: FontSizeOption;
  startedAt: string;
}

export interface ReadingProgress {
  activeDayNumber: number;
  scheduleStartDate: string; // YYYY-MM-DD local anchor for gentle catch-up
  scheduleShiftCount: number;
  completedDays: Record<string, CompletedDayRecord>;
}
