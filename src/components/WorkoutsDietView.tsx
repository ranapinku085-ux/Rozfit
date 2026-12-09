import React, { useState } from 'react';
import { Play, Utensils } from 'lucide-react';
import { EXERCISE_LIBRARY } from '../data/dailyPlans';
import {
  DietPreference,
  ExerciseItem,
  FitnessLevel,
  UserProfile,
} from '../types';

interface WorkoutsDietViewProps {
  profile: UserProfile;
  onStartTimer: (exercise: ExerciseItem) => void;
  onUpdatePreferences: (dietPref: DietPreference, level: FitnessLevel) => void;
}

type CategoryFilter = 'all' | 'warmup' | 'cardio' | 'core' | 'cooldown';

export const WorkoutsDietView: React.FC<WorkoutsDietViewProps> = ({
  profile,
  onStartTimer,
  onUpdatePreferences,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [imgFailed, setImgFailed] = useState(false);
  const isHi = profile.language === 'hinglish';

  const filteredExercises =
    filter === 'all'
      ? EXERCISE_LIBRARY
      : EXERCISE_LIBRARY.filter((e) => e.category === filter);

  const filterTabs: { id: CategoryFilter; en: string; hi: string }[] = [
    { id: 'all', en: 'All', hi: 'Sabhi' },
    { id: 'warmup', en: 'Warm-up', hi: 'Warm-up' },
    { id: 'cardio', en: 'Fat Burn', hi: 'Cardio' },
    { id: 'core', en: 'Core & Tone', hi: 'Pet & Strength' },
    { id: 'cooldown', en: 'Stretch', hi: 'Stretch' },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner + Plan Preferences */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="p-6 lg:col-span-7">
            <p className="text-xs font-medium text-emerald-700">
              {isHi ? 'Offline Exercise & Diet Library' : 'Offline Exercise & Diet Library'}
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
              {isHi
                ? 'Simple Home Exercises aur Apna Diet Mode Chunein'
                : 'Customize Your Daily Workouts & Diet Plan'}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {isHi
                ? 'Yahan chune gaye preference ke hisaab se roz naya daily task aur ghar ka diet plan apne aap banega—bina internet ke.'
                : 'Your daily tasks automatically adapt to your food preference and stamina level—stored completely offline.'}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-semibold text-slate-700">
                  {isHi ? 'Khane ki Pasand (Diet)' : 'Diet Preference'}
                </span>
                <div className="mt-2 flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                  {(
                    [
                      { id: 'veg', en: 'Veg', hi: 'Veg' },
                      { id: 'eggetarian', en: 'Egg', hi: 'Egg' },
                      { id: 'nonveg', en: 'Non-Veg', hi: 'Non-Veg' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdatePreferences(opt.id, profile.level)}
                      className={`min-h-[40px] flex-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        profile.dietPref === opt.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {isHi ? opt.hi : opt.en}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700">
                  {isHi ? 'Exercise Level' : 'Fitness Level'}
                </span>
                <div className="mt-2 flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                  {(
                    [
                      { id: 'beginner', en: 'Easy', hi: 'Aasan' },
                      { id: 'moderate', en: 'Medium', hi: 'Medium' },
                      { id: 'active', en: 'Active', hi: 'Tez' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdatePreferences(profile.dietPref, opt.id)}
                      className={`min-h-[40px] flex-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        profile.level === opt.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {isHi ? opt.hi : opt.en}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[190px] bg-emerald-50 lg:col-span-5">
            {!imgFailed ? (
              <img
                src="/src/assets/images/exercise_home_cardio_1796815096495.jpg"
                alt="Home fitness mat and lightweight gear"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-sm font-semibold text-emerald-800">
                {isHi ? 'Ghar par Simple Workout' : 'Home Fitness Library'}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter Bar + Exercise Cards */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-lg font-bold text-slate-900">
            {isHi ? 'Sabhi Simple Home Exercises' : 'All Simple Home Exercises'}
          </h2>
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isHi ? tab.hi : tab.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredExercises.map((ex) => {
            const steps = isHi ? ex.stepsHi : ex.stepsEn;
            return (
              <article
                key={ex.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {ex.category.toUpperCase()} · {ex.durationMin} min ·{' '}
                    <span className="font-mono-tabular">{ex.caloriesBurn} kcal</span>
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900">
                    {isHi ? ex.nameHi : ex.nameEn}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {isHi ? ex.repsOrNoteHi : ex.repsOrNoteEn}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
                    {steps.slice(0, 2).map((step, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono-tabular font-semibold text-emerald-700">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onStartTimer(ex)}
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-emerald-600 hover:border-emerald-600 hover:text-white"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>{isHi ? 'Guided Timer Chalayein' : 'Practice with Timer'}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Simple Fat-Loss Diet Golden Rules */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2.5">
          <Utensils className="h-5 w-5 text-emerald-700" />
          <h2 className="text-lg font-bold text-slate-900">
            {isHi ? 'Wajan Kam Karne ke 4 Aasan Diet Niyam' : '4 Simple Rules for Steady Fat Loss'}
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: '01',
              titleEn: 'Salad Before Meals',
              titleHi: 'Khane se Pehle Salad',
              descEn: 'Eat 1 bowl of cucumber, carrot, or tomato 10 minutes before lunch and dinner.',
              descHi: 'Lunch aur dinner se 10 minute pehle 1 katori kacha salad khayein.',
            },
            {
              num: '02',
              titleEn: 'Cut Liquid Sugar',
              titleHi: 'Cheeni aur Cold Drinks Band',
              descEn: 'Skip sugar in tea/coffee and avoid packaged juices and sodas completely.',
              descHi: 'Chai-coffee mein cheeni aur bazaar ke cold drinks bilkul band karein.',
            },
            {
              num: '03',
              titleEn: 'Protein in Every Plate',
              titleHi: 'Har Thali mein Protein',
              descEn: 'Include dal, sprouts, curd, paneer, eggs, or chicken to preserve muscle.',
              descHi: 'Dal, sprouts, dahi, paneer, anda ya chicken har meal mein shamil karein.',
            },
            {
              num: '04',
              titleEn: 'Light & Early Dinner',
              titleHi: 'Halka aur Jaldi Dinner',
              descEn: 'Keep dinner light and finish at least 2 hours before sleeping.',
              descHi: 'Raat ka khana halka rakhein aur sone se 2 ghante pehle kha lein.',
            },
          ].map((rule) => (
            <div key={rule.num} className="border-t border-slate-100 pt-3">
              <span className="font-mono-tabular text-xs font-bold text-emerald-700">
                {rule.num}
              </span>
              <h3 className="mt-1 text-sm font-bold text-slate-900">
                {isHi ? rule.titleHi : rule.titleEn}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {isHi ? rule.descHi : rule.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
