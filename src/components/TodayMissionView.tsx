import React, { useState } from 'react';
import {
  Bell,
  Check,
  ChevronDown,
  ChevronUp,
  Droplets,
  Flame,
  Footprints,
  Play,
  Plus,
  Minus,
  Scale,
  Sparkles,
} from 'lucide-react';
import {
  DailyLog,
  DailyMission,
  ExerciseItem,
  MealSlot,
  NotificationSchedule,
  UserProfile,
} from '../types';
import { getDateString } from '../data/dailyPlans';
import { PWAInstallButton } from './PWAInstallButton';

interface TodayMissionViewProps {
  profile: UserProfile;
  mission: DailyMission;
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
  dayLog: DailyLog;
  streak: number;
  schedule: NotificationSchedule;
  onToggleExercise: (exerciseId: string) => void;
  onToggleMeal: (slot: MealSlot) => void;
  onToggleBonus: () => void;
  onChangeWater: (delta: number) => void;
  onAddSteps: (delta: number) => void;
  onStartTimer: (exercise: ExerciseItem) => void;
  onOpenWeightModal: () => void;
  onOpenRemindersTab: () => void;
}

const MEAL_SLOT_LABELS: Record<MealSlot, { en: string; hi: string; time: string }> = {
  morning_drink: { en: 'Morning Drink', hi: 'Subah ka Paani', time: '07:00' },
  breakfast: { en: 'Breakfast', hi: 'Nashta', time: '08:30' },
  lunch: { en: 'Lunch', hi: 'Dopahar ka Khana', time: '13:00' },
  evening_snack: { en: 'Evening Snack', hi: 'Shaam ka Snack', time: '17:00' },
  dinner: { en: 'Light Dinner', hi: 'Raat ka Halka Khana', time: '20:00' },
};

export const TodayMissionView: React.FC<TodayMissionViewProps> = ({
  profile,
  mission,
  selectedDate,
  onSelectDate,
  dayLog,
  streak,
  schedule,
  onToggleExercise,
  onToggleMeal,
  onToggleBonus,
  onChangeWater,
  onAddSteps,
  onStartTimer,
  onOpenWeightModal,
  onOpenRemindersTab,
}) => {
  const [expandedExId, setExpandedExId] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [dietImgFailed, setDietImgFailed] = useState(false);

  const isHi = profile.language === 'hinglish';
  const todayStr = getDateString(0);

  // Build 7-day scroller: 4 past days, Today, 2 upcoming days
  const dateChips = [-4, -3, -2, -1, 0, 1, 2].map((offset) => {
    const dStr = getDateString(offset);
    const d = new Date(dStr + 'T00:00:00');
    const dayShort = d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3);
    const dayNum = d.getDate();
    return { dStr, dayShort, dayNum, isToday: offset === 0, isFuture: offset > 0 };
  });

  const totalTasks = mission.exercises.length + mission.meals.length + 1;
  const doneTasks =
    dayLog.completedExerciseIds.length +
    dayLog.completedMealSlots.length +
    (dayLog.bonusDone ? 1 : 0);
  const completionPct = Math.round((doneTasks / totalTasks) * 100);

  const weightLost = Math.max(0, Math.round((profile.startWeightKg - profile.currentWeightKg) * 10) / 10);
  const remainingKg = Math.max(0, Math.round((profile.currentWeightKg - profile.targetWeightKg) * 10) / 10);
  const heightM = profile.heightCm / 100;
  const bmi = heightM > 0 ? (profile.currentWeightKg / (heightM * heightM)).toFixed(1) : '—';

  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (completionPct / 100) * ringCircumference;

  const isPreviewDay = selectedDate > todayStr;

  return (
    <div className="space-y-6">
      {/* Horizontal Date Scroller */}
      <div className="flex items-center justify-between gap-4 overflow-x-auto pb-1">
        <div className="flex items-center gap-2">
          {dateChips.map((chip) => {
            const active = chip.dStr === selectedDate;
            return (
              <button
                key={chip.dStr}
                type="button"
                onClick={() => onSelectDate(chip.dStr)}
                className={`flex min-h-[52px] min-w-[54px] flex-col items-center justify-center rounded-xl border px-3 py-1.5 text-center transition-colors shrink-0 ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`text-[11px] font-medium ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {chip.isToday ? (isHi ? 'Aaj' : 'Today') : chip.dayShort}
                </span>
                <span className="font-mono-tabular text-sm font-bold">{chip.dayNum}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden text-right text-xs text-slate-500 sm:block shrink-0">
          {isPreviewDay
            ? isHi
              ? 'Kal ka naya task preview'
              : 'Tomorrow’s fresh task preview'
            : isHi
              ? 'Roz naya exercise aur diet plan'
              : 'Fresh daily task generated offline'}
        </div>
      </div>

      {/* Main 12-column Desktop Split / Stacked Mobile */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Primary Column (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Hero Mission Card */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
              <div className="flex flex-col justify-between p-6 md:col-span-7">
                <div>
                  <p className="text-xs font-medium text-emerald-700">
                    {isHi ? `Din ${mission.dayNumber}` : `Day ${mission.dayNumber}`} ·{' '}
                    {mission.exercises.reduce((a, b) => a + b.durationMin, 0)} min ·{' '}
                    {mission.totalBurnKcal} kcal burn
                  </p>
                  <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                    {isHi ? mission.themeHi : mission.themeEn}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {isHi ? mission.focusHi : mission.focusEn}
                  </p>
                </div>

                {/* Bonus Daily Habit Row */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={onToggleBonus}
                    className="flex min-h-[48px] w-full items-start gap-3 rounded-xl p-2 text-left transition-colors hover:bg-slate-50"
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        dayLog.bonusDone
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-slate-500">
                        {isHi ? 'Aaj ka Khaas Niyam (Bonus Task)' : 'Daily Fat-Loss Habit'}
                      </span>
                      <span
                        className={`mt-0.5 block text-sm font-medium ${
                          dayLog.bonusDone ? 'text-slate-400 line-through' : 'text-slate-900'
                        }`}
                      >
                        {isHi ? mission.bonusHabitHi : mission.bonusHabitEn}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="relative min-h-[180px] bg-emerald-50 md:col-span-5">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_morning_workout_1796815096483.jpg"
                    alt="Bright home workout mat ready for daily exercise"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[180px] flex-col items-center justify-center p-6 text-emerald-800">
                    <Sparkles className="h-8 w-8" />
                    <span className="mt-2 text-xs font-medium">
                      {isHi ? 'Ghar par aasan workout' : 'Simple Home Workout'}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs text-slate-200">
                      {isHi ? 'Aaj ka Target' : 'Today’s Target'}
                    </p>
                    <p className="font-mono-tabular text-lg font-bold">
                      {mission.targetSteps.toLocaleString()} {isHi ? 'steps' : 'steps'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartTimer(mission.exercises[0])}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>{isHi ? 'Start Karein' : 'Start Now'}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Simple Home Exercises Section */}
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {isHi ? 'Aaj ki Simple Exercises' : 'Today’s Simple Exercises'}
                </h2>
                <p className="text-xs text-slate-500">
                  {isHi
                    ? `Bina kisi machine ke ghar par karein · ${dayLog.completedExerciseIds.length}/${mission.exercises.length} poori`
                    : `No equipment needed · ${dayLog.completedExerciseIds.length} of ${mission.exercises.length} completed`}
                </p>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-emerald-700">
                {mission.totalBurnKcal} kcal burn
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {mission.exercises.map((ex, index) => {
                const done = dayLog.completedExerciseIds.includes(ex.id);
                const expanded = expandedExId === ex.id;
                const steps = isHi ? ex.stepsHi : ex.stepsEn;

                return (
                  <div key={ex.id} className="px-6 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleExercise(ex.id)}
                        className="flex min-h-[44px] flex-1 items-center gap-3.5 text-left"
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            done
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white text-transparent hover:border-emerald-500'
                          }`}
                        >
                          <Check className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono-tabular font-semibold text-slate-700">
                              0{index + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{isHi ? ex.repsOrNoteHi : ex.repsOrNoteEn}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{ex.caloriesBurn} kcal</span>
                          </div>
                          <p
                            className={`mt-0.5 text-sm font-semibold sm:text-base ${
                              done ? 'text-slate-400 line-through' : 'text-slate-900'
                            }`}
                          >
                            {isHi ? ex.nameHi : ex.nameEn}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onStartTimer(ex)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                        >
                          <Play className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{ex.durationMin}m</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedExId(expanded ? null : ex.id)}
                          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
                          aria-label={expanded ? 'Hide steps' : 'Show steps'}
                        >
                          {expanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {expanded && (
                      <ol className="mt-3 ml-9 space-y-1.5 border-t border-slate-100 pt-3 text-sm text-slate-600">
                        {steps.map((step, sIdx) => (
                          <li key={sIdx} className="flex gap-2">
                            <span className="font-mono-tabular text-xs font-semibold text-emerald-700 pt-0.5">
                              {sIdx + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Daily Diet Plan Section */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-emerald-50">
                  {!dietImgFailed ? (
                    <img
                      src="/src/assets/images/diet_balanced_meal_1796815098428.jpg"
                      alt="Balanced home cooked weight loss meal"
                      referrerPolicy="no-referrer"
                      onError={() => setDietImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs font-bold text-emerald-700">
                      Diet
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {isHi ? 'Aaj ka Simple Diet Plan' : 'Today’s Balanced Diet Plan'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {profile.dietPref === 'veg'
                      ? isHi
                        ? 'Shakahari (Veg)'
                        : 'Vegetarian'
                      : profile.dietPref === 'eggetarian'
                        ? 'Eggetarian'
                        : 'Non-Veg'}{' '}
                    · <span className="font-mono-tabular">{mission.totalDietKcal} kcal</span> ·{' '}
                    <span className="font-mono-tabular">
                      {dayLog.completedMealSlots.length}/{mission.meals.length}
                    </span>{' '}
                    {isHi ? 'logged' : 'meals tracked'}
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {mission.meals.map((meal) => {
                const done = dayLog.completedMealSlots.includes(meal.slot);
                const label = MEAL_SLOT_LABELS[meal.slot];

                return (
                  <button
                    key={meal.slot}
                    type="button"
                    onClick={() => onToggleMeal(meal.slot)}
                    className="flex min-h-[64px] w-full items-start gap-3.5 px-6 py-4 text-left transition-colors hover:bg-slate-50"
                  >
                    <span
                      className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        done
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">
                          {isHi ? label.hi : label.en}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{label.time}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{meal.calories} kcal</span>
                        {meal.proteinG > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{meal.proteinG}g protein</span>
                          </>
                        )}
                      </div>
                      <p
                        className={`mt-0.5 text-sm font-semibold sm:text-base ${
                          done ? 'text-slate-400 line-through' : 'text-slate-900'
                        }`}
                      >
                        {isHi ? meal.titleHi : meal.titleEn}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {isHi ? meal.portionHi : meal.portionEn} — {isHi ? meal.tipHi : meal.tipEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Summary & Quick Trackers Sidebar (4 cols) */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Today's Progress Ring & Streak */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {isHi ? 'Aaj ki Progress' : 'Daily Completion'}
                </p>
                <p className="font-mono-tabular mt-1 text-3xl font-bold text-slate-900">
                  {completionPct}%
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  <span className="font-mono-tabular font-semibold">{doneTasks}</span> /{' '}
                  <span className="font-mono-tabular">{totalTasks}</span>{' '}
                  {isHi ? 'tasks poore hue' : 'tasks finished'}
                </p>
              </div>

              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 92 92">
                  <circle
                    cx="46"
                    cy="46"
                    r={ringRadius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="7"
                  />
                  <circle
                    cx="46"
                    cy="46"
                    r={ringRadius}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-[stroke-dashoffset] duration-300"
                  />
                </svg>
                <Flame className="h-6 w-6 text-amber-600" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
              <div>
                <span className="text-xs text-slate-500">
                  {isHi ? 'Lagataar Streak' : 'Active Streak'}
                </span>
                <p className="font-mono-tabular mt-0.5 text-lg font-bold text-slate-900">
                  {streak} {isHi ? 'din' : streak === 1 ? 'day' : 'days'}
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500">
                  {isHi ? 'Wajan Kam Hua' : 'Weight Lost'}
                </span>
                <p className="font-mono-tabular mt-0.5 text-lg font-bold text-emerald-700">
                  -{weightLost.toFixed(1)} kg
                </p>
              </div>
            </div>
          </section>

          {/* Weight & Goal Snapshot */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-slate-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  {isHi ? 'Wajan Tracker' : 'Weight Tracker'}
                </h3>
              </div>
              <span className="font-mono-tabular text-xs text-slate-500">BMI {bmi}</span>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <div>
                <p className="font-mono-tabular text-3xl font-bold text-slate-900">
                  {profile.currentWeightKg.toFixed(1)}{' '}
                  <span className="text-sm font-medium text-slate-500">kg</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {isHi
                    ? `Target ${profile.targetWeightKg} kg · ${remainingKg} kg baaki`
                    : `Target ${profile.targetWeightKg} kg · ${remainingKg} kg to go`}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenWeightModal}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
              >
                {isHi ? 'Wajan Likhein' : 'Log Weight'}
              </button>
            </div>
          </section>

          {/* Water & Steps Quick Trackers */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            {/* Water */}
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-sky-600" />
                  <span className="text-sm font-bold text-slate-900">
                    {isHi ? 'Paani (Water)' : 'Water Intake'}
                  </span>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-slate-700">
                  {dayLog.waterGlasses} / {profile.dailyWaterTargetGlasses}{' '}
                  {isHi ? 'glass' : 'glasses'}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeWater(-1)}
                  disabled={dayLog.waterGlasses <= 0}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  aria-label="Remove one glass of water"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-sky-600 transition-all duration-200"
                    style={{
                      width: `${Math.min(
                        100,
                        (dayLog.waterGlasses / profile.dailyWaterTargetGlasses) * 100
                      )}%`,
                    }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onChangeWater(1)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white hover:bg-sky-700"
                  aria-label="Add one glass of water"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Steps */}
            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Footprints className="h-4 w-4 text-emerald-700" />
                  <span className="text-sm font-bold text-slate-900">
                    {isHi ? 'Aaj ke Steps' : 'Daily Steps'}
                  </span>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-slate-700">
                  {dayLog.stepsLogged.toLocaleString()} / {mission.targetSteps.toLocaleString()}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAddSteps(500)}
                  className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  +500 {isHi ? 'kadam' : 'steps'}
                </button>
                <button
                  type="button"
                  onClick={() => onAddSteps(1500)}
                  className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  +1,500 {isHi ? 'kadam' : 'steps'}
                </button>
              </div>
            </div>
          </section>

          {/* Offline Notification & Install Card */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-emerald-700" />
                <h3 className="text-sm font-bold text-slate-900">
                  {isHi ? 'Daily Offline Alerts' : 'Daily Offline Alerts'}
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-600">
                {schedule.enabled
                  ? isHi
                    ? `On (${schedule.morningTime})`
                    : `On (${schedule.morningTime})`
                  : isHi
                    ? 'Off'
                    : 'Off'}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              {isHi
                ? 'Mobile data ON ho ya OFF, roz subah exercise aur diet notification pane ke liye reminders set karein.'
                : 'Get daily task reminders whether mobile data is ON or OFF using local device alerts.'}
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onOpenRemindersTab}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {schedule.enabled
                  ? isHi
                    ? 'Reminder Time Badlein'
                    : 'Manage Alert Schedule'
                  : isHi
                    ? 'Daily Notification Chalu Karein'
                    : 'Enable Daily Reminders'}
              </button>
              <div className="pt-1">
                <PWAInstallButton language={profile.language} variant="primary" />
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
