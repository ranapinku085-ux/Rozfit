import React, { useEffect, useMemo, useState } from 'react';
import { Bell, CalendarCheck2, Dumbbell, LineChart } from 'lucide-react';
import {
  AppTab,
  DailyLog,
  DietPreference,
  ExerciseItem,
  FitnessLevel,
  Language,
  MealSlot,
  NotificationSchedule,
  UserProfile,
  WeightEntry,
} from './types';
import { generateDailyMission, getDateString } from './data/dailyPlans';
import {
  computeStreak,
  getOrCreateDayLog,
  loadDailyLogs,
  loadNotificationSchedule,
  loadProfile,
  loadWeightHistory,
  saveDailyLogs,
  saveNotificationSchedule,
  saveProfile,
  saveWeightHistory,
} from './utils/storage';
import {
  syncScheduleToServiceWorker,
  triggerDueCheckNow,
} from './utils/offlineNotifications';
import { OfflineStatusNotice } from './components/PWAInstallButton';
import { TodayMissionView } from './components/TodayMissionView';
import { WorkoutsDietView } from './components/WorkoutsDietView';
import { ProgressView } from './components/ProgressView';
import { RemindersView } from './components/RemindersView';
import { ExerciseTimerModal } from './components/ExerciseTimerModal';
import { WeightLogModal } from './components/WeightLogModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('today');
  const [selectedDate, setSelectedDate] = useState<string>(() => getDateString(0));

  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [logs, setLogs] = useState<Record<string, DailyLog>>(() => loadDailyLogs());
  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>(() =>
    loadWeightHistory()
  );
  const [schedule, setSchedule] = useState<NotificationSchedule>(() =>
    loadNotificationSchedule()
  );

  const [timerExercise, setTimerExercise] = useState<ExerciseItem | null>(null);
  const [weightModalOpen, setWeightModalOpen] = useState(false);

  const todayStr = getDateString(0);
  const isHi = profile.language === 'hinglish';

  const todayMission = useMemo(
    () =>
      generateDailyMission(
        todayStr,
        profile.dietPref,
        profile.level,
        profile.joinedDateStr
      ),
    [todayStr, profile.dietPref, profile.level, profile.joinedDateStr]
  );

  const selectedMission = useMemo(
    () =>
      generateDailyMission(
        selectedDate,
        profile.dietPref,
        profile.level,
        profile.joinedDateStr
      ),
    [selectedDate, profile.dietPref, profile.level, profile.joinedDateStr]
  );

  const dayLog = useMemo(
    () => getOrCreateDayLog(logs, selectedDate),
    [logs, selectedDate]
  );

  const streak = useMemo(() => computeStreak(logs), [logs]);

  // Persist changes locally
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveDailyLogs(logs);
  }, [logs]);

  useEffect(() => {
    saveWeightHistory(weightHistory);
  }, [weightHistory]);

  useEffect(() => {
    saveNotificationSchedule(schedule);
  }, [schedule]);

  // Sync schedule & today's task to IndexedDB + Service Worker for offline alerts
  useEffect(() => {
    const firstEx = isHi
      ? todayMission.exercises[1]?.nameHi || todayMission.exercises[0]?.nameHi
      : todayMission.exercises[1]?.nameEn || todayMission.exercises[0]?.nameEn;
    const lunchMeal = todayMission.meals.find((m) => m.slot === 'lunch');
    const mealName = lunchMeal
      ? isHi
        ? lunchMeal.titleHi
        : lunchMeal.titleEn
      : 'Balanced Meal';

    void syncScheduleToServiceWorker({
      ...schedule,
      language: profile.language,
      streak,
      todayExercise: firstEx || 'Simple Home Workout',
      todayMeal: mealName,
    });
  }, [schedule, profile.language, streak, todayMission, isHi]);

  // Periodic local check for due offline notifications when app is open or resumed
  useEffect(() => {
    if (!schedule.enabled) return;

    void triggerDueCheckNow();
    const interval = window.setInterval(() => {
      void triggerDueCheckNow();
    }, 30000);

    const handleResume = () => {
      if (document.visibilityState === 'visible') {
        void triggerDueCheckNow();
      }
    };

    window.addEventListener('focus', handleResume);
    document.addEventListener('visibilitychange', handleResume);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', handleResume);
      document.removeEventListener('visibilitychange', handleResume);
    };
  }, [schedule.enabled]);

  const updateDayLog = (updater: (prev: DailyLog) => DailyLog) => {
    setLogs((prev) => {
      const current = getOrCreateDayLog(prev, selectedDate);
      return {
        ...prev,
        [selectedDate]: updater(current),
      };
    });
  };

  const handleToggleExercise = (exerciseId: string) => {
    updateDayLog((curr) => {
      const exists = curr.completedExerciseIds.includes(exerciseId);
      const nextIds = exists
        ? curr.completedExerciseIds.filter((id) => id !== exerciseId)
        : [...curr.completedExerciseIds, exerciseId];
      return { ...curr, completedExerciseIds: nextIds };
    });
  };

  const handleMarkExerciseDone = (exerciseId: string) => {
    updateDayLog((curr) => {
      if (curr.completedExerciseIds.includes(exerciseId)) return curr;
      return {
        ...curr,
        completedExerciseIds: [...curr.completedExerciseIds, exerciseId],
      };
    });
  };

  const handleToggleMeal = (slot: MealSlot) => {
    updateDayLog((curr) => {
      const exists = curr.completedMealSlots.includes(slot);
      const nextSlots = exists
        ? curr.completedMealSlots.filter((s) => s !== slot)
        : [...curr.completedMealSlots, slot];
      return { ...curr, completedMealSlots: nextSlots };
    });
  };

  const handleToggleBonus = () => {
    updateDayLog((curr) => ({ ...curr, bonusDone: !curr.bonusDone }));
  };

  const handleChangeWater = (delta: number) => {
    updateDayLog((curr) => ({
      ...curr,
      waterGlasses: Math.max(0, Math.min(20, curr.waterGlasses + delta)),
    }));
  };

  const handleAddSteps = (delta: number) => {
    updateDayLog((curr) => ({
      ...curr,
      stepsLogged: Math.max(0, curr.stepsLogged + delta),
    }));
  };

  const handleSaveWeight = (weightKg: number, note?: string) => {
    const entryDate = todayStr;
    setWeightHistory((prev) => {
      const filtered = prev.filter((e) => e.dateStr !== entryDate);
      return [...filtered, { dateStr: entryDate, weightKg, note }].sort((a, b) =>
        a.dateStr.localeCompare(b.dateStr)
      );
    });
    setProfile((prev) => ({
      ...prev,
      currentWeightKg: weightKg,
      startWeightKg: Math.max(prev.startWeightKg, weightKg),
    }));
  };

  const handleDeleteWeightEntry = (dateStr: string) => {
    setWeightHistory((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((e) => e.dateStr !== dateStr);
      const latest = next[next.length - 1];
      if (latest) {
        setProfile((p) => ({ ...p, currentWeightKg: latest.weightKg }));
      }
      return next;
    });
  };

  const handleUpdatePreferences = (dietPref: DietPreference, level: FitnessLevel) => {
    setProfile((prev) => ({ ...prev, dietPref, level }));
  };

  const handleUpdateGoals = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const setLanguage = (language: Language) => {
    setProfile((prev) => ({ ...prev, language }));
  };

  const navItems: { id: AppTab; en: string; hi: string; icon: React.ReactNode }[] = [
    {
      id: 'today',
      en: 'Today',
      hi: 'Aaj',
      icon: <CalendarCheck2 className="h-5 w-5" />,
    },
    {
      id: 'workouts',
      en: 'Exercises',
      hi: 'Exercise',
      icon: <Dumbbell className="h-5 w-5" />,
    },
    {
      id: 'progress',
      en: 'Progress',
      hi: 'Progress',
      icon: <LineChart className="h-5 w-5" />,
    },
    {
      id: 'alerts',
      en: 'Reminders',
      hi: 'Alerts',
      icon: <Bell className="h-5 w-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 text-slate-900 md:pb-12">
      {/* Sticky Top Bar (Strict 3-zone Top Bar Contract; 48px height on mobile) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('today');
              setSelectedDate(todayStr);
            }}
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            RozFit
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-slate-900 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:bg-emerald-600'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isHi ? item.hi : item.en}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setWeightModalOpen(true)}
              className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 md:min-h-[42px] md:px-4 md:text-sm whitespace-nowrap shrink-0"
            >
              {isHi ? 'Wajan Likhein' : 'Log Weight'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main id="top" className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-7">
        <OfflineStatusNotice language={profile.language} />

        {/* Subtle Workspace Language Switcher */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-500">
            {isHi
              ? 'Roz naya weight-loss task · Bina internet bhi chalta hai'
              : 'Daily weight-loss coach · Works 100% online & offline'}
          </p>
          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-0.5">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                profile.language === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hinglish')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                profile.language === 'hinglish'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hinglish
            </button>
          </div>
        </div>

        {activeTab === 'today' && (
          <TodayMissionView
            profile={profile}
            mission={selectedMission}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            dayLog={dayLog}
            streak={streak}
            schedule={schedule}
            onToggleExercise={handleToggleExercise}
            onToggleMeal={handleToggleMeal}
            onToggleBonus={handleToggleBonus}
            onChangeWater={handleChangeWater}
            onAddSteps={handleAddSteps}
            onStartTimer={(ex) => setTimerExercise(ex)}
            onOpenWeightModal={() => setWeightModalOpen(true)}
            onOpenRemindersTab={() => setActiveTab('alerts')}
          />
        )}

        {activeTab === 'workouts' && (
          <WorkoutsDietView
            profile={profile}
            onStartTimer={(ex) => setTimerExercise(ex)}
            onUpdatePreferences={handleUpdatePreferences}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressView
            profile={profile}
            weightHistory={weightHistory}
            logs={logs}
            streak={streak}
            onOpenWeightModal={() => setWeightModalOpen(true)}
            onDeleteWeightEntry={handleDeleteWeightEntry}
            onUpdateGoals={handleUpdateGoals}
          />
        )}

        {activeTab === 'alerts' && (
          <RemindersView
            language={profile.language}
            schedule={schedule}
            onUpdateSchedule={setSchedule}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Bar (56px height + safe area -> total fixed mobile height ~104px <= 15% cap) */}
      <nav
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 pb-safe backdrop-blur-md md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid h-14 grid-cols-4 items-center">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                  active ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.icon}
                <span className="truncate">{isHi ? item.hi : item.en}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Guided Exercise Timer Modal */}
      <ExerciseTimerModal
        exercise={timerExercise}
        language={profile.language}
        isCompleted={
          timerExercise ? dayLog.completedExerciseIds.includes(timerExercise.id) : false
        }
        onClose={() => setTimerExercise(null)}
        onMarkComplete={handleMarkExerciseDone}
      />

      {/* Quick Weight Log Modal */}
      <WeightLogModal
        open={weightModalOpen}
        currentWeightKg={profile.currentWeightKg}
        targetWeightKg={profile.targetWeightKg}
        language={profile.language}
        onClose={() => setWeightModalOpen(false)}
        onSaveWeight={handleSaveWeight}
      />
    </div>
  );
}
