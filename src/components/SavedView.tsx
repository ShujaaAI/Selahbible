import { ArrowRight, Bookmark, BookOpen, MessageSquareHeart, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CompletedDayRecord, ExperienceLevel, SavedVerse } from '../types/reading';

interface SavedViewProps {
  savedVerses: SavedVerse[];
  completedDays: Record<string, CompletedDayRecord>;
  onRemoveVerse: (id: string) => void;
  onOpenReadingDay: (track: ExperienceLevel, dayNumber: number) => void;
  onGoToToday: () => void;
}

type SavedFilter = 'all' | 'verses' | 'reflections';

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

export function SavedView({
  savedVerses,
  completedDays,
  onRemoveVerse,
  onOpenReadingDay,
  onGoToToday,
}: SavedViewProps) {
  const [filter, setFilter] = useState<SavedFilter>('all');

  const reflections = useMemo(() => {
    return Object.values(completedDays)
      .filter((item) => item.reaction || (item.note && item.note.trim().length > 0))
      .sort((a, b) => b.completedAt.localeCompare(a.completedAt));
  }, [completedDays]);

  const showVerses = filter === 'all' || filter === 'verses';
  const showReflections = filter === 'all' || filter === 'reflections';

  const hasAnyItems = savedVerses.length > 0 || reflections.length > 0;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs sm:text-sm font-medium text-[#4A6B53] mb-1 tabular-nums">
            {savedVerses.length} {savedVerses.length === 1 ? 'Verse' : 'Verses'} ·{' '}
            {reflections.length}{' '}
            {reflections.length === 1 ? 'Reflection' : 'Reflections'}
          </p>
          <h1 className="font-scripture text-2xl sm:text-3xl font-semibold text-[#1E2421]">
            Saved Verses & Reflections
          </h1>
        </div>

        {/* Interactive Segmented Filter */}
        <div
          className="inline-flex items-center p-1 rounded-xl bg-[#EFEAE1] border border-[#E8E2D9] self-start sm:self-auto"
          role="tablist"
          aria-label="Filter saved items"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'verses', label: 'Verses' },
              { id: 'reflections', label: 'Reflections' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#1E2421] shadow-xs'
                    : 'text-[#5A655E] hover:text-[#1E2421]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {!hasAnyItems ? (
        <div className="bg-white rounded-3xl border border-[#E8E2D9] p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E8E2D9] text-[#4A6B53] flex items-center justify-center mx-auto">
            <Bookmark className="w-5 h-5" />
          </div>
          <div className="max-w-sm mx-auto space-y-1.5">
            <h2 className="font-scripture text-lg font-semibold text-[#1E2421]">
              Your quiet keepsakes appear here
            </h2>
            <p className="text-sm text-[#5A655E] leading-relaxed">
              Tap the bookmark icon beside any verse while reading, or select a reflection reaction at the end of today’s passage.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToToday}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1E3A5F] hover:bg-[#172D4A] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
          >
            <span>Go to Today’s Reading</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {showVerses && (
            <section aria-label="Bookmarked verses" className="space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#1E2421]">
                  Bookmarked Verses
                </h2>
              </div>

              {savedVerses.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#E8E2D9] p-5 text-sm text-[#5A655E]">
                  No verses bookmarked yet. Tap the bookmark icon next to any verse in Today’s reading to save it here.
                </div>
              ) : (
                <div className="space-y-3">
                  {savedVerses.map((verse) => (
                    <article
                      key={verse.id}
                      className="bg-white rounded-2xl border border-[#E8E2D9] p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenReadingDay(verse.track, verse.dayNumber)}
                          className="text-xs font-semibold text-[#1E3A5F] hover:underline text-left"
                        >
                          {verse.reference} (v. {verse.verseNumber}) · Day {verse.dayNumber}
                        </button>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#737D76]">
                            {formatShortDate(verse.savedAt)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveVerse(verse.id)}
                            aria-label={`Remove ${verse.reference} verse ${verse.verseNumber}`}
                            className="min-h-[40px] min-w-[40px] -mr-2 rounded-xl flex items-center justify-center text-[#8B948E] hover:text-[#B44C43] hover:bg-[#FAF8F5] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="font-scripture text-base sm:text-lg text-[#1E2421] leading-relaxed">
                        “{verse.text}”
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {showReflections && (
            <section aria-label="Past reflections" className="space-y-3">
              <div className="flex items-center gap-2">
                <MessageSquareHeart
                  className="w-4 h-4 text-[#4A6B53]"
                  aria-hidden="true"
                />
                <h2 className="text-base font-semibold text-[#1E2421]">
                  Past Reflections
                </h2>
              </div>

              {reflections.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#E8E2D9] p-5 text-sm text-[#5A655E]">
                  No reflections recorded yet. Tap a reaction at the bottom of a reading to remember how it spoke to you.
                </div>
              ) : (
                <div className="space-y-3">
                  {reflections.map((entry) => (
                    <article
                      key={entry.key}
                      className="bg-white rounded-2xl border border-[#E8E2D9] p-5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenReadingDay(entry.track, entry.dayNumber)}
                          className="text-xs font-semibold text-[#1E3A5F] hover:underline text-left"
                        >
                          Day {entry.dayNumber} · {entry.reference}
                        </button>
                        <span className="text-xs text-[#737D76]">
                          {formatShortDate(entry.completedAt)}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[#1E2421]">
                        {entry.title}
                        {entry.reaction ? (
                          <span className="text-[#4A6B53] font-semibold">
                            {' '}
                            · {entry.reaction}
                          </span>
                        ) : null}
                      </p>
                      {entry.note && (
                        <p className="text-sm text-[#5A655E] leading-relaxed bg-[#FAF8F5] rounded-xl px-3.5 py-2.5 border border-[#EFEAE1]">
                          {entry.note}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
}
