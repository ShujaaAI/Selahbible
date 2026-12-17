import {
  BibleTranslation,
  DailyReadingPlan,
  PassageSegment,
  ScriptureVerse,
} from '../types/reading';

interface BollsVerseRaw {
  pk?: number;
  verse: number;
  text: string;
}

interface CachedChapter {
  translation: BibleTranslation;
  bookId: number;
  chapter: number;
  verses: ScriptureVerse[];
  fetchedAt: string;
}

export interface LoadedPassageSegment {
  bookId: number;
  bookName: string;
  chapter: number;
  reference: string;
  verses: ScriptureVerse[];
  fullChapterCount: number;
  isSliced: boolean;
}

export interface DayScriptureResult {
  segments: LoadedPassageSegment[];
  source: 'api' | 'cache' | 'fallback';
  fallbackReason?: 'offline' | 'restricted';
}

const CHAPTER_CACHE_KEY = 'selah_bolls_chapter_cache_v1';

// Built-in Genesis 1 fallback so Returning Readers on Day 1 also work offline
const GENESIS_1_FALLBACK: ScriptureVerse[] = [
  { verse: 1, text: 'In the beginning, God created the heavens and the earth.' },
  { verse: 2, text: 'The earth was formless and empty. Darkness was on the surface of the deep and God’s Spirit was hovering over the surface of the waters.' },
  { verse: 3, text: 'God said, “Let there be light,” and there was light.' },
  { verse: 4, text: 'God saw the light, and saw that it was good. God divided the light from the darkness.' },
  { verse: 5, text: 'God called the light “day”, and the darkness he called “night”. There was evening and there was morning, the first day.' },
  { verse: 6, text: 'God said, “Let there be an expanse in the middle of the waters, and let it divide the waters from the waters.”' },
  { verse: 7, text: 'God made the expanse, and divided the waters which were under the expanse from the waters which were above the expanse; and it was so.' },
  { verse: 8, text: 'God called the expanse “sky”. There was evening and there was morning, a second day.' },
  { verse: 9, text: 'God said, “Let the waters under the sky be gathered together to one place, and let the dry land appear;” and it was so.' },
  { verse: 10, text: 'God called the dry land “earth”, and the gathering together of the waters he called “seas”. God saw that it was good.' },
];

/**
 * Strips inline HTML tags (<br>, <i>, <b>, etc.), footnote markers (<sup>...</sup>),
 * Strong's numbers (<S>...</S>), and decodes HTML entities into clean prose.
 */
export function cleanBollsVerseText(rawHtml: string): string {
  if (!rawHtml) return '';

  let cleaned = rawHtml
    .replace(/<sup\b[^>]*>[\s\S]*?<\/sup>/gi, '')
    .replace(/<S\b[^>]*>[\s\S]*?<\/S>/gi, '');

  cleaned = cleaned.replace(/<br\s*\/?>/gi, ' ');
  cleaned = cleaned.replace(/<[^>]+>/g, '');

  cleaned = cleaned
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&rsquo;/gi, '’')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&ldquo;/gi, '“')
    .replace(/&rdquo;/gi, '”')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCharCode(code) : '';
    });

  return cleaned.replace(/\s+/g, ' ').trim();
}

function isPublisherRestrictedResponse(rawVerses: BollsVerseRaw[]): boolean {
  if (rawVerses.length === 0) return true;
  const sample = rawVerses[0]?.text ?? '';
  return (
    sample.includes('Biblica, Inc. has prohibited') ||
    sample.includes('prohibited me from using')
  );
}

function readChapterCache(): Record<string, CachedChapter> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CHAPTER_CACHE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, CachedChapter>;
  } catch {
    return {};
  }
}

function writeChapterToCache(entry: CachedChapter): void {
  if (typeof window === 'undefined') return;
  try {
    const cache = readChapterCache();
    const key = `${entry.translation}:${entry.bookId}:${entry.chapter}`;
    cache[key] = entry;
    window.localStorage.setItem(CHAPTER_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore storage quota gracefully
  }
}

export function getCachedChapter(
  translation: BibleTranslation,
  bookId: number,
  chapter: number
): ScriptureVerse[] | null {
  const cache = readChapterCache();
  const key = `${translation}:${bookId}:${chapter}`;
  const entry = cache[key];
  if (!entry || !Array.isArray(entry.verses) || entry.verses.length === 0) {
    return null;
  }
  return entry.verses;
}

export function areAllDayPassagesCached(
  translation: BibleTranslation,
  day: DailyReadingPlan
): boolean {
  return day.passages.every(
    (p) => getCachedChapter(translation, p.bookId, p.chapter) !== null
  );
}

export function getCachedDayScripture(
  translation: BibleTranslation,
  day: DailyReadingPlan,
  expandFullChapter = false
): DayScriptureResult | null {
  const segments: LoadedPassageSegment[] = [];
  for (const seg of day.passages) {
    const cached = getCachedChapter(translation, seg.bookId, seg.chapter);
    if (!cached) return null;
    segments.push(buildSegment(seg, cached, expandFullChapter));
  }
  return { segments, source: 'cache' };
}

function buildSegment(
  seg: PassageSegment,
  fullVerses: ScriptureVerse[],
  expandFullChapter: boolean
): LoadedPassageSegment {
  const shouldSlice = !expandFullChapter && seg.verseLimit !== null;
  const sliced = shouldSlice ? fullVerses.slice(0, seg.verseLimit!) : fullVerses;
  const first = sliced[0]?.verse ?? 1;
  const last = sliced[sliced.length - 1]?.verse ?? first;
  const reference =
    sliced.length === 0
      ? `${seg.bookName} ${seg.chapter}`
      : first === last
        ? `${seg.bookName} ${seg.chapter}:${first}`
        : `${seg.bookName} ${seg.chapter}:${first}–${last}`;

  return {
    bookId: seg.bookId,
    bookName: seg.bookName,
    chapter: seg.chapter,
    reference,
    verses: sliced,
    fullChapterCount: fullVerses.length,
    isSliced: shouldSlice && fullVerses.length > sliced.length,
  };
}

async function fetchSingleChapter(
  translation: BibleTranslation,
  seg: PassageSegment,
  dayFallbackVerses?: ScriptureVerse[],
  signal?: AbortSignal
): Promise<{
  verses: ScriptureVerse[];
  source: 'api' | 'cache' | 'fallback';
  fallbackReason?: 'offline' | 'restricted';
}> {
  const cached = getCachedChapter(translation, seg.bookId, seg.chapter);
  if (cached) {
    return { verses: cached, source: 'cache' };
  }

  const url = `https://bolls.life/get-text/${translation}/${seg.bookId}/${seg.chapter}/`;
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = (await response.json()) as BollsVerseRaw[];
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Empty chapter response');
    }

    if (isPublisherRestrictedResponse(data)) {
      const fallback = getBuiltInFallback(seg, dayFallbackVerses);
      return {
        verses: fallback,
        source: 'fallback',
        fallbackReason: 'restricted',
      };
    }

    const cleanedVerses: ScriptureVerse[] = data
      .map((item) => ({
        verse: Number(item.verse),
        text: cleanBollsVerseText(item.text),
      }))
      .filter((v) => Number.isFinite(v.verse) && v.text.length > 0);

    if (cleanedVerses.length === 0) {
      throw new Error('No clean verses parsed');
    }

    writeChapterToCache({
      translation,
      bookId: seg.bookId,
      chapter: seg.chapter,
      verses: cleanedVerses,
      fetchedAt: new Date().toISOString(),
    });

    return { verses: cleanedVerses, source: 'api' };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    const fallback = getBuiltInFallback(seg, dayFallbackVerses);
    return {
      verses: fallback,
      source: 'fallback',
      fallbackReason: 'offline',
    };
  }
}

function getBuiltInFallback(
  seg: PassageSegment,
  dayFallbackVerses?: ScriptureVerse[]
): ScriptureVerse[] {
  if (dayFallbackVerses && dayFallbackVerses.length > 0) {
    return dayFallbackVerses;
  }
  if (seg.bookId === 1 && seg.chapter === 1) {
    return GENESIS_1_FALLBACK;
  }
  return [];
}

export async function fetchDayScripture(
  translation: BibleTranslation,
  day: DailyReadingPlan,
  expandFullChapter = false,
  signal?: AbortSignal
): Promise<DayScriptureResult> {
  const results = await Promise.all(
    day.passages.map((seg, idx) =>
      fetchSingleChapter(
        translation,
        seg,
        idx === 0 ? day.fallbackVerses : undefined,
        signal
      )
    )
  );

  const segments = results.map((res, idx) =>
    buildSegment(day.passages[idx], res.verses, expandFullChapter)
  );

  const fallbackResult = results.find((r) => r.source === 'fallback');
  if (fallbackResult) {
    return {
      segments,
      source: 'fallback',
      fallbackReason: fallbackResult.fallbackReason,
    };
  }

  const hasApi = results.some((r) => r.source === 'api');
  return {
    segments,
    source: hasApi ? 'api' : 'cache',
  };
}
