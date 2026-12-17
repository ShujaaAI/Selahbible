import { BIBLE_BOOK_BY_ID, BIBLE_BOOKS } from '../data/bibleBooks';
import {
  EIGHT_MOVEMENTS,
  FOUNDATION_BRIDGE_DAYS,
  FOUNDATION_BRIDGE_META,
} from '../data/movements';
import {
  DailyPaceId,
  DailyReadingPlan,
  ExperienceLevel,
  MovementDefinition,
  MovementNumber,
  PassageSegment,
} from '../types/reading';

interface ChapterRef {
  bookId: number;
  bookName: string;
  chapter: number;
}

function getChaptersForMovement(movementId: Exclude<MovementNumber, 0>): ChapterRef[] {
  const list: ChapterRef[] = [];
  for (const book of BIBLE_BOOKS) {
    if (book.movementId === movementId) {
      for (let ch = 1; ch <= book.chapters; ch++) {
        list.push({
          bookId: book.bookId,
          bookName: book.name,
          chapter: ch,
        });
      }
    }
  }
  return list;
}

function formatChapterGroupReference(chapters: ChapterRef[], verseLimit: number | null): string {
  if (chapters.length === 0) return '';
  if (chapters.length === 1) {
    const c = chapters[0];
    if (verseLimit !== null) {
      return `${c.bookName} ${c.chapter}:1–${verseLimit}`;
    }
    return `${c.bookName} ${c.chapter}`;
  }

  // Group contiguous chapters by book name
  const groups: Array<{ bookName: string; start: number; end: number }> = [];
  for (const item of chapters) {
    const last = groups[groups.length - 1];
    if (last && last.bookName === item.bookName && last.end + 1 === item.chapter) {
      last.end = item.chapter;
    } else {
      groups.push({ bookName: item.bookName, start: item.chapter, end: item.chapter });
    }
  }

  return groups
    .map((g) =>
      g.start === g.end ? `${g.bookName} ${g.start}` : `${g.bookName} ${g.start}–${g.end}`
    )
    .join(' · ');
}

function buildDayTitle(chapters: ChapterRef[], movement: MovementDefinition): string {
  if (chapters.length === 0) return movement.title;
  const first = chapters[0];
  if (first.chapter === 1) {
    return `Entering ${first.bookName}`;
  }
  const ref = formatChapterGroupReference(chapters, null);
  return `${ref}`;
}

function buildContextPrimer(
  chapters: ChapterRef[],
  movement: MovementDefinition,
  dayNumber: number,
  experienceLevel: ExperienceLevel
): string {
  const first = chapters[0];
  const book = BIBLE_BOOK_BY_ID[first.bookId];
  const last = chapters[chapters.length - 1];
  const spansMultipleBooks = first.bookId !== last.bookId;

  if (spansMultipleBooks) {
    const secondBook = BIBLE_BOOK_BY_ID[last.bookId];
    return `${book?.summary ?? movement.summary} Today you wrap up ${first.bookName} and step directly into ${last.bookName}: ${secondBook?.summary ?? ''}`;
  }

  if (first.chapter === 1) {
    return `${book?.summary ?? movement.summary} Take a calm breath as you open ${first.bookName} Chapter 1 inside ${movement.badge} (${movement.title}).`;
  }

  if (experienceLevel === 'beginner' && dayNumber === 15) {
    return `Welcome to Day 15 and Movement 1: Beginnings & Covenant. ${book?.summary ?? ''}`;
  }

  return `${book?.summary ?? movement.summary} Today’s reading continues through ${formatChapterGroupReference(chapters, null)} at a steady, sustainable pace.`;
}

function buildEncouragement(dayNumber: number, movement: MovementDefinition, isLastDayInMovement: boolean): string {
  if (dayNumber === 365) {
    return 'Day 365 of 365 complete! You have walked all the way from Genesis to Revelation—one quiet day at a time.';
  }
  if (isLastDayInMovement) {
    return `You finished ${movement.badge}: ${movement.title}! Tomorrow opens the next major movement of Scripture.`;
  }
  if (dayNumber % 7 === 0) {
    return `Week ${Math.ceil(dayNumber / 7)} complete. Consistency isn’t perfection—it’s simply returning with grace.`;
  }
  return 'Quiet faithfulness adds up. Another day rooted in the overarching story of Scripture.';
}

/**
 * Allocates `chapters` deterministically across `dayCount` days using `weights`,
 * guaranteeing every day receives at least 1 chapter and zero chapters are dropped.
 */
function distributeChaptersAcrossDays(
  chapters: ChapterRef[],
  dayCount: number,
  weights: number[]
): ChapterRef[][] {
  const totalChapters = chapters.length;
  const result: ChapterRef[][] = [];

  // Ensure each day gets at least 1 chapter if totalChapters >= dayCount
  if (totalChapters <= dayCount) {
    for (let i = 0; i < dayCount; i++) {
      const idx = Math.min(totalChapters - 1, Math.floor((i / dayCount) * totalChapters));
      result.push([chapters[idx]]);
    }
    return result;
  }

  const remainingToDistribute = totalChapters - dayCount;
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  let cursor = 0;
  let cumWeight = 0;
  let prevExtra = 0;

  for (let i = 0; i < dayCount; i++) {
    cumWeight += weights[i];
    const targetExtra =
      i === dayCount - 1
        ? remainingToDistribute
        : Math.round((cumWeight / totalWeight) * remainingToDistribute);
    const extraForDay = Math.max(0, targetExtra - prevExtra);
    prevExtra = targetExtra;

    const count = 1 + extraForDay;
    const slice = chapters.slice(cursor, cursor + count);
    cursor += count;
    result.push(slice);
  }

  return result;
}

function estimateReadingStats(
  passages: PassageSegment[],
  dayNumber: number,
  experienceLevel: ExperienceLevel,
  dailyPace: DailyPaceId
): { minutes: number; verses: number } {
  // Partial-chapter early ramp-up
  const first = passages[0];
  if (passages.length === 1 && first && first.verseLimit !== null) {
    const verses = first.verseLimit;
    const minutes = verses <= 8 ? 3 : verses <= 12 ? 4 : 5;
    return { minutes, verses };
  }

  // Full chapters (~25–28 verses avg per chapter, ~4–5 mins per chapter at calm pace)
  const chapterCount = passages.length;
  const avgVerses = chapterCount * 24;

  // Early weeks still feel gentler if beginner/micro
  if (experienceLevel === 'beginner' && dayNumber <= 14) {
    const mins = dailyPace === 'micro' ? 3 : dailyPace === 'steady' ? 5 : 8;
    return { minutes: mins, verses: dailyPace === 'micro' ? 8 : dailyPace === 'steady' ? 15 : 22 };
  }

  const rawMinutes = Math.round(chapterCount * 4.2);
  const clampedMinutes = Math.max(4, Math.min(16, rawMinutes));
  return { minutes: clampedMinutes, verses: avgVerses };
}

export function generate365DayPlan(
  experienceLevel: ExperienceLevel,
  dailyPace: DailyPaceId
): DailyReadingPlan[] {
  const days: DailyReadingPlan[] = [];

  if (experienceLevel === 'beginner') {
    // Days 1–14: Gentle 14-day Foundation Bridge in John & Psalms (3–5 mins/day)
    for (const spec of FOUNDATION_BRIDGE_DAYS) {
      // Scale softly from 8 verses (Week 1) -> 12–16 verses (Week 2), or full chapter for Deep Dive
      let verseLimit: number | null = null;
      if (dailyPace === 'micro') {
        verseLimit = spec.dayNumber <= 7 ? 8 : 12;
      } else if (dailyPace === 'steady') {
        verseLimit = spec.dayNumber <= 7 ? 14 : 16;
      }

      const passages: PassageSegment[] = [
        {
          bookId: spec.bookId,
          bookName: spec.bookName,
          chapter: spec.chapter,
          verseLimit,
        },
      ];

      const stats = estimateReadingStats(passages, spec.dayNumber, experienceLevel, dailyPace);
      const ref = formatChapterGroupReference(
        [{ bookId: spec.bookId, bookName: spec.bookName, chapter: spec.chapter }],
        verseLimit
      );

      days.push({
        dayNumber: spec.dayNumber,
        weekNumber: Math.ceil(spec.dayNumber / 7),
        movementId: 0,
        movementLabel: FOUNDATION_BRIDGE_META.badge,
        title: spec.title,
        reference: ref,
        passages,
        estimatedMinutes: stats.minutes,
        estimatedVerses: stats.verses,
        contextPrimer: spec.contextPrimer,
        encouragementNote: spec.encouragementNote,
        fallbackVerses: spec.fallbackVerses,
      });
    }
  }

  // Build Movements 1–8 across remaining days (Days 1–365 for Returning, Days 15–365 for Beginner)
  for (const movement of EIGHT_MOVEMENTS) {
    const range =
      experienceLevel === 'beginner' ? movement.beginnerRange : movement.returningRange;
    const dayCount = range.end - range.start + 1;
    const chapters = getChaptersForMovement(movement.id as Exclude<MovementNumber, 0>);

    // Progressive ramp-up weights in Movement 1 so early weeks are lighter and scale up smoothly
    const weights = Array.from({ length: dayCount }, (_, idx) => {
      if (movement.id === 1) {
        if (experienceLevel === 'returning') {
          // Week 1 (Days 1–7): strictly 1 chapter/day (weight 0 extra)
          if (idx < 7) return 0;
          // Weeks 2–3 (Days 8–21): gentle ramp 0.35 -> 0.9
          if (idx < 21) return 0.35 + (0.55 * (idx - 7)) / 14;
          return 1.35;
        } else {
          // Beginner Days 15–21 (Week 3): 1–2 chapters/day
          if (idx < 7) return 0.15;
          // Weeks 4–6 (Days 22–42): gentle ramp 0.4 -> 1.0
          if (idx < 28) return 0.4 + (0.6 * (idx - 7)) / 21;
          return 1.3;
        }
      }
      return 1;
    });

    const allocated = distributeChaptersAcrossDays(chapters, dayCount, weights);

    allocated.forEach((dayChapters, idx) => {
      const dayNumber = range.start + idx;

      // Returning Reader: honor gentler verse slicing during Weeks 1–2 for Micro/Steady starters
      let firstChapterVerseLimit: number | null = null;
      if (experienceLevel === 'returning' && dayChapters.length === 1 && dayNumber <= 7) {
        if (dailyPace === 'micro') firstChapterVerseLimit = 8;
        else if (dailyPace === 'steady') firstChapterVerseLimit = 15;
      }

      const passages: PassageSegment[] = dayChapters.map((ch, pIdx) => ({
        bookId: ch.bookId,
        bookName: ch.bookName,
        chapter: ch.chapter,
        verseLimit: pIdx === 0 ? firstChapterVerseLimit : null,
      }));

      const stats = estimateReadingStats(passages, dayNumber, experienceLevel, dailyPace);
      const ref = formatChapterGroupReference(dayChapters, firstChapterVerseLimit);

      days.push({
        dayNumber,
        weekNumber: Math.ceil(dayNumber / 7),
        movementId: movement.id,
        movementLabel: `${movement.badge}: ${movement.title}`,
        title: buildDayTitle(dayChapters, movement),
        reference: ref,
        passages,
        estimatedMinutes: stats.minutes,
        estimatedVerses: stats.verses,
        contextPrimer: buildContextPrimer(dayChapters, movement, dayNumber, experienceLevel),
        encouragementNote: buildEncouragement(
          dayNumber,
          movement,
          idx === allocated.length - 1
        ),
      });
    });
  }

  return days.sort((a, b) => a.dayNumber - b.dayNumber);
}

export function getMovementsForTrack(experienceLevel: ExperienceLevel): MovementDefinition[] {
  if (experienceLevel === 'beginner') {
    return [FOUNDATION_BRIDGE_META, ...EIGHT_MOVEMENTS];
  }
  return EIGHT_MOVEMENTS;
}
