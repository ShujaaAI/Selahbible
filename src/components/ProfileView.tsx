import { Check, Cloud, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PACE_OPTIONS, TRACK_METADATA } from '../data/movements';
import {
  DailyPaceId,
  ExperienceLevel,
  FontSizeOption,
  UserProfile,
} from '../types/reading';

interface ProfileViewProps {
  userProfile: UserProfile;
  daysReadCount: number;
  savedCount: number;
  onChangePace: (pace: DailyPaceId) => void;
  onChangeTrack: (track: ExperienceLevel) => void;
  onCycleFontSize: (direction: 'smaller' | 'larger') => void;
  onResetOnboarding: () => void;
}

const FONT_LABELS: Record<FontSizeOption, string> = {
  sm: 'Compact',
  md: 'Standard',
  lg: 'Comfortable',
  xl: 'Large',
};

export function ProfileView({
  userProfile,
  daysReadCount,
  savedCount,
  onChangePace,
  onChangeTrack,
  onCycleFontSize,
  onResetOnboarding,
}: ProfileViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [syncWaitlistClicked, setSyncWaitlistClicked] = useState(false);

  const tracks = [TRACK_METADATA.beginner, TRACK_METADATA.returning];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <header>
        <p className="text-xs sm:text-sm font-medium text-[#4A6B53] mb-1 tabular-nums">
          {daysReadCount} / 365 Days Read ·{' '}
          {savedCount} {savedCount === 1 ? 'Saved Verse' : 'Saved Verses'}
        </p>
        <h1 className="font-scripture text-2xl sm:text-3xl font-semibold text-[#1E2421]">
          Your Reading Preferences
        </h1>
      </header>

      {/* Sync Progress / Sign In (Coming Soon) */}
      <section className="bg-white rounded-3xl border border-[#E8E2D9] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#1E3A5F]/8 text-[#1E3A5F] flex items-center justify-center shrink-0">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-base font-semibold text-[#1E2421]">
                  Sync Progress / Sign In
                </h2>
                <span className="text-[11px] font-semibold text-[#9B6F21] bg-[#C8963E]/12 px-2 py-0.5 rounded-md">
                  Coming Soon
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#5A655E] leading-relaxed">
                Your 365-day progress and cached chapters are saved safely on this device. Optional accounts are coming soon to sync across phone and desktop.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSyncWaitlistClicked(true)}
            disabled={syncWaitlistClicked}
            className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 border transition-colors ${
              syncWaitlistClicked
                ? 'bg-[#4A6B53]/12 border-[#4A6B53]/30 text-[#4A6B53]'
                : 'bg-[#FAF8F5] hover:bg-[#EFEAE1] border-[#E8E2D9] text-[#1E2421]'
            }`}
          >
            {syncWaitlistClicked ? (
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Saved on device</span>
              </span>
            ) : (
              'Notify when available'
            )}
          </button>
        </div>
      </section>

      {/* Pace Adjustment Controls */}
      <section className="bg-white rounded-3xl border border-[#E8E2D9] p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#1E2421]">
            Starting Daily Pace
          </h2>
          <p className="text-xs sm:text-sm text-[#5A655E] mt-0.5">
            Adjust anytime to change how gently your opening weeks ramp up toward the full-year rhythm.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PACE_OPTIONS.map((option) => {
            const active = userProfile.dailyPace === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChangePace(option.id)}
                aria-pressed={active}
                className={`min-h-[64px] p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  active
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-[#FAF8F5] text-[#1E2421] border-[#E8E2D9] hover:border-[#C8BEB0]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full mb-1">
                  <span className="text-sm font-semibold">{option.label}</span>
                  {active && <Check className="w-4 h-4 shrink-0" />}
                </div>
                <span
                  className={`text-xs tabular-nums ${
                    active ? 'text-white/80' : 'text-[#5A655E]'
                  }`}
                >
                  {option.minutesPerDay} mins/day · {option.volumeSummary}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Experience Track & Text Size */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white rounded-3xl border border-[#E8E2D9] p-5 sm:p-6 space-y-3.5">
          <div>
            <h2 className="text-base font-semibold text-[#1E2421]">
              365-Day Track
            </h2>
            <p className="text-xs text-[#5A655E] mt-0.5">
              Switch between starting with the 14-day Foundation Bridge or entering Genesis on Day 1.
            </p>
          </div>

          <div className="space-y-2.5">
            {tracks.map((track) => {
              const active = userProfile.experienceLevel === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onChangeTrack(track.id)}
                  aria-pressed={active}
                  className={`w-full min-h-[56px] p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors ${
                    active
                      ? 'bg-[#FAF8F5] border-[#1E3A5F] ring-1 ring-[#1E3A5F]'
                      : 'bg-[#FAF8F5] border-[#E8E2D9] hover:border-[#C8BEB0]'
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1E2421]">
                      {track.label}
                    </p>
                    <p className="text-xs text-[#5A655E]">{track.subtitle}</p>
                  </div>
                  {active && (
                    <span className="w-6 h-6 rounded-full bg-[#1E3A5F] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-[#E8E2D9] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#1E2421]">
              Scripture Font Size
            </h2>
            <p className="text-xs text-[#5A655E] mt-0.5">
              Current setting: {FONT_LABELS[userProfile.fontSize]}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 bg-[#FAF8F5] rounded-2xl border border-[#E8E2D9] p-3">
            <button
              type="button"
              onClick={() => onCycleFontSize('smaller')}
              disabled={userProfile.fontSize === 'sm'}
              aria-label="Decrease Scripture font size"
              className="min-h-[44px] px-4 rounded-xl bg-white border border-[#E8E2D9] text-sm font-semibold text-[#1E2421] disabled:opacity-40 flex items-center gap-1 hover:border-[#C8BEB0] transition-colors"
            >
              <span>A</span>
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-scripture text-base text-[#1E2421]">
              Still waters
            </span>
            <button
              type="button"
              onClick={() => onCycleFontSize('larger')}
              disabled={userProfile.fontSize === 'xl'}
              aria-label="Increase Scripture font size"
              className="min-h-[44px] px-4 rounded-xl bg-white border border-[#E8E2D9] text-sm font-semibold text-[#1E2421] disabled:opacity-40 flex items-center gap-1 hover:border-[#C8BEB0] transition-colors"
            >
              <span>A</span>
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </div>

      {/* Reset Onboarding for Testing */}
      <section className="bg-white rounded-3xl border border-[#E8E2D9] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#1E2421]">
            Start Fresh / Test Onboarding
          </h2>
          <p className="text-xs sm:text-sm text-[#5A655E] mt-0.5">
            Clears local reading progress and returns to the two-step welcome flow.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E8E2D9] bg-[#FAF8F5] hover:bg-[#EFEAE1] text-sm font-medium text-[#1E2421] inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Onboarding</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E8E2D9] bg-white text-xs font-medium text-[#5A655E] hover:text-[#1E2421] transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmReset(false);
                onResetOnboarding();
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#9B3B33] hover:bg-[#823029] text-white text-xs font-medium transition-colors"
            >
              Confirm Reset
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
