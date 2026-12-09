import React, { useState } from 'react';
import { Calendar, Flame, Scale, Trash2, TrendingDown } from 'lucide-react';
import { DailyLog, Language, UserProfile, WeightEntry } from '../types';
import { getDateString } from '../data/dailyPlans';

interface ProgressViewProps {
  profile: UserProfile;
  weightHistory: WeightEntry[];
  logs: Record<string, DailyLog>;
  streak: number;
  onOpenWeightModal: () => void;
  onDeleteWeightEntry: (dateStr: string) => void;
  onUpdateGoals: (updates: Partial<UserProfile>) => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  profile,
  weightHistory,
  logs,
  streak,
  onOpenWeightModal,
  onDeleteWeightEntry,
  onUpdateGoals,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [targetInput, setTargetInput] = useState(String(profile.targetWeightKg));
  const [heightInput, setHeightInput] = useState(String(profile.heightCm));
  const [savedBanner, setSavedBanner] = useState(false);

  const isHi = profile.language === 'hinglish';

  const totalLost = Math.max(
    0,
    Math.round((profile.startWeightKg - profile.currentWeightKg) * 10) / 10
  );
  const remaining = Math.max(
    0,
    Math.round((profile.currentWeightKg - profile.targetWeightKg) * 10) / 10
  );
  const heightM = profile.heightCm / 100;
  const bmi = heightM > 0 ? profile.currentWeightKg / (heightM * heightM) : 0;
  const bmiLabel =
    bmi === 0
      ? '—'
      : bmi < 18.5
        ? isHi
          ? 'Underweight'
          : 'Underweight'
        : bmi < 25
          ? isHi
            ? 'Normal'
            : 'Healthy Range'
          : bmi < 30
            ? isHi
              ? 'Overweight'
              : 'Overweight'
            : isHi
              ? 'Obese'
              : 'High BMI';

  // Aggregate workouts & active days across logs
  const logValues = Object.values(logs);
  const totalExercisesDone = logValues.reduce(
    (sum, l) => sum + l.completedExerciseIds.length,
    0
  );
  const activeDaysCount = logValues.filter(
    (l) => l.completedExerciseIds.length >= 1 || l.completedMealSlots.length >= 2
  ).length;

  // Last 14 days grid
  const last14Days = Array.from({ length: 14 }, (_, idx) => {
    const offset = idx - 13;
    const dStr = getDateString(offset);
    const log = logs[dStr];
    const exCount = log?.completedExerciseIds.length ?? 0;
    const mealCount = log?.completedMealSlots.length ?? 0;
    const score = exCount + mealCount;
    const status: 'complete' | 'partial' | 'empty' =
      score >= 6 ? 'complete' : score >= 2 ? 'partial' : 'empty';
    const d = new Date(dStr + 'T00:00:00');
    return {
      dStr,
      dayNum: d.getDate(),
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
      status,
      exCount,
      mealCount,
    };
  });

  // SVG Chart Calculations
  const chartEntries = weightHistory.slice(-14);
  const allVals = chartEntries.map((e) => e.weightKg).concat([profile.targetWeightKg]);
  const minVal = Math.floor(Math.min(...allVals) - 1);
  const maxVal = Math.ceil(Math.max(...allVals) + 1);
  const svgW = 640;
  const svgH = 220;
  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const getX = (i: number) =>
    chartEntries.length <= 1
      ? padL + plotW / 2
      : padL + (i / (chartEntries.length - 1)) * plotW;

  const getY = (val: number) =>
    padT + ((maxVal - val) / Math.max(1, maxVal - minVal)) * plotH;

  const linePath = chartEntries
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(pt.weightKg).toFixed(1)}`)
    .join(' ');

  const targetY = getY(profile.targetWeightKg);

  const handleSaveGoals = (e: React.FormEvent) => {
    e.preventDefault();
    const t = Number(targetInput);
    const h = Number(heightInput);
    if (Number.isNaN(t) || t < 35 || t > 200 || Number.isNaN(h) || h < 110 || h > 230) {
      return;
    }
    onUpdateGoals({
      targetWeightKg: Math.round(t * 10) / 10,
      heightCm: Math.round(h),
    });
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top 4-KPI Summary Strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{isHi ? 'Abhi ka Wajan' : 'Current Weight'}</span>
            <Scale className="h-4 w-4 text-slate-400" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-slate-900">
            {profile.currentWeightKg.toFixed(1)} kg
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {isHi ? `Target: ${profile.targetWeightKg} kg` : `Goal: ${profile.targetWeightKg} kg`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{isHi ? 'Kul Wajan Ghata' : 'Total Lost'}</span>
            <TrendingDown className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-emerald-700">
            -{totalLost.toFixed(1)} kg
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {isHi ? `${remaining.toFixed(1)} kg baaki` : `${remaining.toFixed(1)} kg remaining`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{isHi ? 'Lagataar Streak' : 'Active Streak'}</span>
            <Flame className="h-4 w-4 text-amber-600" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-slate-900">
            {streak} {isHi ? 'din' : streak === 1 ? 'day' : 'days'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            <span className="font-mono-tabular">{activeDaysCount}</span>{' '}
            {isHi ? 'active din kul' : 'active days total'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{isHi ? 'Body Mass Index' : 'Current BMI'}</span>
            <Calendar className="h-4 w-4 text-slate-400" />
          </div>
          <p className="font-mono-tabular mt-2 text-2xl font-bold text-slate-900">
            {bmi > 0 ? bmi.toFixed(1) : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {bmiLabel} · <span className="font-mono-tabular">{totalExercisesDone}</span>{' '}
            {isHi ? 'exercises' : 'workouts'}
          </p>
        </div>
      </div>

      {/* Weight Chart + 14-Day Consistency */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Weight Chart */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {isHi ? 'Wajan Kam Hone ka Graph' : 'Weight Loss Trajectory'}
              </h2>
              <p className="text-xs text-slate-500">
                {isHi
                  ? 'Roz subah khali pet wajan log karein aur trend dekhein.'
                  : 'Log your weight consistently to track your trend toward your goal.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenWeightModal}
              className="min-h-[44px] rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap"
            >
              {isHi ? '+ Naya Wajan Likhein' : '+ Log Weight'}
            </button>
          </div>

          {chartEntries.length === 0 ? (
            <div className="mt-6 flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center">
              <p className="text-sm font-medium text-slate-700">
                {isHi ? 'Abhi koi weight entry nahi hai' : 'No weight entries yet'}
              </p>
              <button
                type="button"
                onClick={onOpenWeightModal}
                className="mt-3 min-h-[44px] rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
              >
                {isHi ? 'Pehla Wajan Log Karein' : 'Log First Entry'}
              </button>
            </div>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="h-56 w-full min-w-[460px]"
                role="img"
                aria-label="Weight progress chart"
              >
                {/* Horizontal grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const val = minVal + (maxVal - minVal) * (1 - t);
                  const y = padT + plotH * t;
                  return (
                    <g key={t}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={svgW - padR}
                        y2={y}
                        stroke="#F1F5F9"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 text-[10px]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {val.toFixed(0)}
                      </text>
                    </g>
                  );
                })}

                {/* Target Goal Dashed Line */}
                <line
                  x1={padL}
                  y1={targetY}
                  x2={svgW - padR}
                  y2={targetY}
                  stroke="#059669"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text
                  x={svgW - padR}
                  y={targetY - 6}
                  textAnchor="end"
                  className="fill-emerald-700 text-[10px] font-semibold"
                >
                  Target {profile.targetWeightKg} kg
                </text>

                {/* Main Trajectory Line */}
                {chartEntries.length > 1 && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Points */}
                {chartEntries.map((pt, i) => {
                  const cx = getX(i);
                  const cy = getY(pt.weightKg);
                  const active = hoveredIdx === i;
                  return (
                    <g key={pt.dateStr}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={active ? 6 : 4.5}
                        fill="#059669"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(i)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        onClick={() => setHoveredIdx(active ? null : i)}
                      />
                      <text
                        x={cx}
                        y={svgH - 10}
                        textAnchor="middle"
                        className="fill-slate-400 text-[10px]"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {pt.dateStr.slice(5)}
                      </text>
                      {active && (
                        <g transform={`translate(${Math.min(Math.max(cx, 70), svgW - 70)}, ${Math.max(cy - 28, 22)})`}>
                          <rect
                            x="-40"
                            y="-16"
                            width="80"
                            height="22"
                            rx="6"
                            fill="#0F172A"
                          />
                          <text
                            x="0"
                            y="-2"
                            textAnchor="middle"
                            className="fill-white text-[11px] font-semibold"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {pt.weightKg.toFixed(1)} kg
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </section>

        {/* 14-Day Consistency Grid */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <h2 className="text-lg font-bold text-slate-900">
            {isHi ? '14-Din ki Consistency' : '14-Day Consistency'}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {isHi
              ? 'Roz exercise ya diet task poora karne par din mark hota hai.'
              : 'Tracks how many daily missions you completed over the last two weeks.'}
          </p>

          <div className="mt-5 grid grid-cols-7 gap-2">
            {last14Days.map((day) => (
              <div
                key={day.dStr}
                title={`${day.dStr}: ${day.exCount} exercises, ${day.mealCount} meals`}
                className={`flex flex-col items-center justify-center rounded-xl border py-2 text-center ${
                  day.status === 'complete'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : day.status === 'partial'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-400'
                }`}
              >
                <span className="text-[10px] font-medium">{day.weekday}</span>
                <span className="font-mono-tabular text-xs font-bold">{day.dayNum}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-emerald-600" />
                {isHi ? 'Poora Din Complete' : 'Full Mission Complete'}
              </span>
              <span className="font-mono-tabular font-semibold">
                {last14Days.filter((d) => d.status === 'complete').length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-emerald-200 bg-emerald-50" />
                {isHi ? 'Aadha Complete' : 'Partial Progress'}
              </span>
              <span className="font-mono-tabular font-semibold">
                {last14Days.filter((d) => d.status === 'partial').length}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Weight History Table + Goal Settings */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">
            {isHi ? 'Wajan History' : 'Weight Log History'}
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-2.5 pr-4">{isHi ? 'Tareekh' : 'Date'}</th>
                  <th className="py-2.5 px-4 text-right">{isHi ? 'Wajan' : 'Weight'}</th>
                  <th className="py-2.5 px-4">{isHi ? 'Note' : 'Note'}</th>
                  <th className="py-2.5 pl-4 text-right">{isHi ? 'Hatayein' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[...weightHistory].reverse().map((entry) => (
                  <tr key={entry.dateStr} className="hover:bg-slate-50">
                    <td className="font-mono-tabular py-3 pr-4 text-xs text-slate-700">
                      {entry.dateStr}
                    </td>
                    <td className="font-mono-tabular py-3 px-4 text-right font-semibold text-slate-900">
                      {entry.weightKg.toFixed(1)} kg
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">
                      {entry.note || '—'}
                    </td>
                    <td className="py-3 pl-4 text-right">
                      {weightHistory.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteWeightEntry(entry.dateStr)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                          aria-label={`Delete entry ${entry.dateStr}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Goal & Profile Settings */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">
            {isHi ? 'Goal & Language Settings' : 'Goal & Language Settings'}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {isHi
              ? 'Apna target weight, height aur app ki bhasha set karein.'
              : 'Update your weight goal, height for BMI, and preferred language.'}
          </p>

          <form onSubmit={handleSaveGoals} className="mt-5 space-y-4">
            <div>
              <span className="block text-xs font-semibold text-slate-700">
                {isHi ? 'App ki Bhasha (Language)' : 'App Language'}
              </span>
              <div className="mt-1.5 flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                {(
                  [
                    { id: 'en', label: 'English' },
                    { id: 'hinglish', label: 'Hinglish (Hindi + Eng)' },
                  ] as const
                ).map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => onUpdateGoals({ language: lang.id as Language })}
                    className={`min-h-[40px] flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      profile.language === lang.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="target-weight" className="block text-xs font-semibold text-slate-700">
                  {isHi ? 'Target Wajan (kg)' : 'Target Weight (kg)'}
                </label>
                <input
                  id="target-weight"
                  type="number"
                  step="0.5"
                  min="35"
                  max="200"
                  value={targetInput}
                  onChange={(e) => setTargetInput(e.target.value)}
                  className="font-mono-tabular mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="height-cm" className="block text-xs font-semibold text-slate-700">
                  {isHi ? 'Height (cm)' : 'Height (cm)'}
                </label>
                <input
                  id="height-cm"
                  type="number"
                  min="110"
                  max="230"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  className="font-mono-tabular mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              {isHi ? 'Settings Save Karein' : 'Save Goal Settings'}
            </button>

            {savedBanner && (
              <p className="text-xs font-semibold text-emerald-700">
                {isHi ? 'Goal settings save ho gayi!' : 'Goal settings updated offline.'}
              </p>
            )}
          </form>
        </section>
      </div>
    </div>
  );
};
