import { ArrowLeft, ArrowRight, BookOpen, Check, Clock } from 'lucide-react';
import { useState } from 'react';
import { PACE_OPTIONS, TRACK_METADATA } from '../data/movements';
import { DailyPaceId, ExperienceLevel } from '../types/reading';

interface OnboardingFlowProps {
  initialExperience?: ExperienceLevel;
  initialPace?: DailyPaceId;
  onComplete: (experience: ExperienceLevel, pace: DailyPaceId) => void;
}

export function OnboardingFlow({
  initialExperience = 'beginner',
  initialPace = 'micro',
  onComplete,
}: OnboardingFlowProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [experience, setExperience] = useState<ExperienceLevel>(initialExperience);
  const [pace, setPace] = useState<DailyPaceId>(initialPace);

  const tracks = [TRACK_METADATA.beginner, TRACK_METADATA.returning];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E2421] flex flex-col justify-between px-4 py-8 sm:px-6 lg:py-12">
      <div className="w-full max-w-xl mx-auto flex-1 flex flex-col justify-center">
        {/* Quiet wordmark & step indicator */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-scripture text-xl font-semibold tracking-tight text-[#1E2421]">
              Selah
            </span>
          </div>
          <span className="text-xs font-medium text-[#5A655E] tabular-nums">
            Step {step} of 2
          </span>
        </div>

        {/* Gentle progress bar */}
        <div className="h-1.5 w-full bg-[#E8E2D9] rounded-full overflow-hidden mb-8">
          <div
            className="h-full bg-[#4A6B53] rounded-full transition-all duration-300"
            style={{ width: step === 1 ? '50%' : '100%' }}
          />
        </div>

        {step === 1 ? (
          <section aria-labelledby="onboarding-step-1-heading">
            <p className="text-sm font-medium text-[#4A6B53] mb-2">
              365-Day Bible in a Year · No rush, no guilt
            </p>
            <h1
              id="onboarding-step-1-heading"
              className="font-scripture text-2xl sm:text-3xl font-semibold text-[#1E2421] leading-snug mb-3 text-balance"
            >
              Where are you starting from today?
            </h1>
            <p className="text-sm sm:text-base text-[#5A655E] leading-relaxed mb-6">
              Both paths walk through all 8 Narrative Movements from Genesis to Revelation in 365 days, tailored to how you’d like to begin.
            </p>

            <div className="space-y-3.5 mb-8">
              {tracks.map((track) => {
                const isSelected = experience === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setExperience(track.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-150 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      isSelected
                        ? 'bg-white border-[#1E3A5F] ring-1 ring-[#1E3A5F] shadow-sm'
                        : 'bg-white border-[#E8E2D9] hover:border-[#C8BEB0]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#5A655E] mb-1">
                          <span>{track.booksSummary}</span>
                        </div>
                        <h2 className="text-base sm:text-lg font-semibold text-[#1E2421] mb-1.5">
                          {track.label}
                        </h2>
                        <p className="text-sm text-[#5A655E] leading-relaxed">
                          {track.description}
                        </p>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isSelected
                            ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                            : 'border-[#CFC7BB] bg-[#FAF8F5]'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full min-h-[48px] px-6 py-3.5 rounded-xl bg-[#1E3A5F] hover:bg-[#172D4A] active:scale-[0.99] text-white font-medium text-sm sm:text-base flex items-center justify-center gap-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <span>Choose your daily pace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        ) : (
          <section aria-labelledby="onboarding-step-2-heading">
            <p className="text-sm font-medium text-[#4A6B53] mb-2">
              Gentle start → Full year
            </p>
            <h1
              id="onboarding-step-2-heading"
              className="font-scripture text-2xl sm:text-3xl font-semibold text-[#1E2421] leading-snug mb-3 text-balance"
            >
              Pick a starting pace that feels easy
            </h1>
            <p className="text-sm sm:text-base text-[#5A655E] leading-relaxed mb-6">
              Small, steady habits last. You start light and gradually scale toward ~12–15 minutes/day so you comfortably complete all 66 books in 365 days.
            </p>

            <div className="space-y-3.5 mb-8">
              {PACE_OPTIONS.map((option) => {
                const isSelected = pace === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPace(option.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-150 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      isSelected
                        ? 'bg-white border-[#1E3A5F] ring-1 ring-[#1E3A5F] shadow-sm'
                        : 'bg-white border-[#E8E2D9] hover:border-[#C8BEB0]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#5A655E] mb-1 tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-[#C8963E]" aria-hidden="true" />
                          <span>{option.minutesPerDay} mins/day</span>
                          <span aria-hidden="true">·</span>
                          <span>{option.volumeSummary}</span>
                        </div>
                        <h2 className="text-base sm:text-lg font-semibold text-[#1E2421] mb-1">
                          {option.label} ({option.minutesPerDay} mins/day)
                        </h2>
                        <p className="text-sm text-[#5A655E] leading-relaxed">
                          {option.description}
                        </p>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isSelected
                            ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                            : 'border-[#CFC7BB] bg-[#FAF8F5]'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[48px] px-4 py-3 rounded-xl bg-white border border-[#E8E2D9] hover:border-[#C8BEB0] text-[#1E2421] font-medium text-sm flex items-center justify-center gap-1.5 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => onComplete(experience, pace)}
                className="flex-1 min-h-[48px] px-6 py-3.5 rounded-xl bg-[#1E3A5F] hover:bg-[#172D4A] active:scale-[0.99] text-white font-medium text-sm sm:text-base flex items-center justify-center gap-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <span>Begin Day 1 of 365</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}
      </div>

      <p className="text-center text-xs text-[#737D76] mt-8">
        You can adjust your track or daily pace anytime in Profile.
      </p>
    </div>
  );
}
