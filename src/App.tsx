import { Bookmark, BookOpen, Compass, User } from 'lucide-react';
import { useState } from 'react';
import { JourneyView } from './components/JourneyView';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ProfileView } from './components/ProfileView';
import { SavedView } from './components/SavedView';
import { TodayView } from './components/TodayView';
import { useAppState } from './hooks/useAppState';
import { AppTab, ExperienceLevel } from './types/reading';

const NAV_ITEMS: Array<{
  id: AppTab;
  label: string;
  icon: typeof BookOpen;
}> = [
  { id: 'today', label: 'Today', icon: BookOpen },
  { id: 'journey', label: 'Journey', icon: Compass },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function App() {
  const {
    userProfile,
    readingProgress,
    savedVerses,
    currentTrackDays,
    movements,
    activeDay,
    daysReadCount,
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
  } = useAppState();

  const [activeTab, setActiveTab] = useState<AppTab>('today');

  if (!userProfile.onboardingCompleted) {
    return (
      <OnboardingFlow
        initialExperience={userProfile.experienceLevel}
        initialPace={userProfile.dailyPace}
        onComplete={(exp, pace) => {
          completeOnboarding(exp, pace);
          setActiveTab('today');
        }}
      />
    );
  }

  const handleOpenDayFromJourney = (dayNumber: number) => {
    setActiveDayNumber(dayNumber);
    setActiveTab('today');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDayFromSaved = (track: ExperienceLevel, dayNumber: number) => {
    if (track !== userProfile.experienceLevel) {
      updateExperienceLevel(track);
    }
    setActiveDayNumber(dayNumber);
    setActiveTab('today');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E2421] flex flex-col">
      {/* Desktop Top Navigation Bar */}
      <header className="hidden lg:block sticky top-0 z-30 bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#E8E2D9]">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('today')}
            className="font-scripture text-xl font-semibold tracking-tight text-[#1E2421] whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <span className="w-8 h-8 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </span>
            <span>Selah</span>
          </button>

          <nav className="flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'text-[#1E3A5F] border-[#1E3A5F]'
                      : 'text-[#5A655E] border-transparent hover:text-[#1E2421]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('today')}
              className="px-4 py-2 rounded-xl bg-[#1E3A5F] hover:bg-[#172D4A] text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums"
            >
              Day {activeDay.dayNumber} of 365
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-md sm:max-w-lg lg:max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-24 lg:py-8">
        {activeTab === 'today' && (
          <TodayView
            userProfile={userProfile}
            activeDay={activeDay}
            completedDays={readingProgress.completedDays}
            daysReadCount={daysReadCount}
            onSelectDay={setActiveDayNumber}
            onOpenJourneyMap={() => {
              setActiveTab('journey');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onChangeTranslation={updateTranslation}
            onCycleFontSize={cycleFontSize}
            onSaveReaction={saveReaction}
            onCompleteDay={completeDay}
            onToggleSaveVerse={toggleSaveVerse}
            isVerseSaved={isVerseSaved}
          />
        )}

        {activeTab === 'journey' && (
          <JourneyView
            userProfile={userProfile}
            days={currentTrackDays}
            movements={movements}
            activeDayNumber={activeDay.dayNumber}
            completedDays={readingProgress.completedDays}
            daysReadCount={daysReadCount}
            daysBehindCalendar={daysBehindCalendar}
            scheduleShiftCount={readingProgress.scheduleShiftCount ?? 0}
            onShiftScheduleForward={shiftScheduleForward}
            onOpenDay={handleOpenDayFromJourney}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            savedVerses={savedVerses}
            completedDays={readingProgress.completedDays}
            onRemoveVerse={removeSavedVerse}
            onOpenReadingDay={handleOpenDayFromSaved}
            onGoToToday={() => setActiveTab('today')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            userProfile={userProfile}
            daysReadCount={daysReadCount}
            savedCount={savedVerses.length}
            onChangePace={updateDailyPace}
            onChangeTrack={updateExperienceLevel}
            onCycleFontSize={cycleFontSize}
            onResetOnboarding={resetOnboarding}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation */}
      <nav
        aria-label="Bottom navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8E2D9] pb-safe"
      >
        <div className="max-w-md mx-auto grid grid-cols-4 h-16 items-center px-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors ${
                  active
                    ? 'text-[#1E3A5F]'
                    : 'text-[#6A736D] hover:text-[#1E2421]'
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  strokeWidth={active ? 2.25 : 1.75}
                  aria-hidden="true"
                />
                <span
                  className={`text-[11px] mt-1 tracking-tight whitespace-nowrap ${
                    active ? 'font-semibold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
