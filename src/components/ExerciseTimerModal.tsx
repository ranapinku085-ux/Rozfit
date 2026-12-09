import React, { useEffect, useState } from 'react';
import { Check, Pause, Play, RotateCcw, X } from 'lucide-react';
import { ExerciseItem, Language } from '../types';

interface ExerciseTimerModalProps {
  exercise: ExerciseItem | null;
  language: Language;
  isCompleted: boolean;
  onClose: () => void;
  onMarkComplete: (exerciseId: string) => void;
}

export const ExerciseTimerModal: React.FC<ExerciseTimerModalProps> = ({
  exercise,
  language,
  isCompleted,
  onClose,
  onMarkComplete,
}) => {
  const totalSeconds = exercise ? exercise.durationMin * 60 : 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (exercise) {
      setSecondsLeft(exercise.durationMin * 60);
      setRunning(false);
    }
  }, [exercise]);

  useEffect(() => {
    if (!running || !exercise) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, exercise]);

  if (!exercise) return null;

  const isHi = language === 'hinglish';
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const progressPct = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;
  const steps = isHi ? exercise.stepsHi : exercise.stepsEn;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exercise-timer-title"
    >
      <div className="w-full max-w-lg rounded-t-3xl border border-slate-200 bg-white p-6 shadow-xl sm:rounded-2xl">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {isHi ? exercise.repsOrNoteHi : exercise.repsOrNoteEn} · {exercise.caloriesBurn} kcal
            </p>
            <h3 id="exercise-timer-title" className="mt-1 text-xl font-bold text-slate-900">
              {isHi ? exercise.nameHi : exercise.nameEn}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close timer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="my-6 flex flex-col items-center justify-center">
          <div className="relative flex h-36 w-36 items-center justify-center">
            <svg className="h-36 w-36 -rotate-90" viewBox="0 0 132 132">
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="8"
              />
              <circle
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke="#059669"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono-tabular text-3xl font-bold text-slate-900">
                {formatted}
              </span>
              <span className="text-xs text-slate-500">
                {secondsLeft === 0
                  ? isHi
                    ? 'Time Poora Hua!'
                    : 'Session Complete'
                  : running
                    ? isHi
                      ? 'Chal Raha Hai'
                      : 'Active'
                    : isHi
                      ? 'Ruka Hua'
                      : 'Paused'}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>
                {running
                  ? isHi
                    ? 'Pause'
                    : 'Pause'
                  : isHi
                    ? 'Timer Shuru Karein'
                    : 'Start Timer'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(totalSeconds);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{isHi ? 'Reset' : 'Reset'}</span>
            </button>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <h4 className="text-sm font-semibold text-slate-900">
            {isHi ? 'Karne ka Aasan Tarika' : 'Simple Step-by-Step Form'}
          </h4>
          <ol className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-600">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="font-mono-tabular text-xs font-semibold text-emerald-700 pt-0.5">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => {
              if (!isCompleted) onMarkComplete(exercise.id);
              onClose();
            }}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <Check className="h-4 w-4" />
            <span>
              {isCompleted
                ? isHi
                  ? 'Pehle se Complete Hai'
                  : 'Already Completed'
                : isHi
                  ? 'Exercise Complete Mark Karein'
                  : 'Mark Exercise Done'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
