import React, { useEffect, useState } from 'react';
import { Minus, Plus, Scale, X } from 'lucide-react';
import { Language } from '../types';

interface WeightLogModalProps {
  open: boolean;
  currentWeightKg: number;
  targetWeightKg: number;
  language: Language;
  onClose: () => void;
  onSaveWeight: (weightKg: number, note?: string) => void;
}

export const WeightLogModal: React.FC<WeightLogModalProps> = ({
  open,
  currentWeightKg,
  targetWeightKg,
  language,
  onClose,
  onSaveWeight,
}) => {
  const [weight, setWeight] = useState(currentWeightKg.toFixed(1));
  const [note, setNote] = useState('');

  useEffect(() => {
    if (open) {
      setWeight(currentWeightKg.toFixed(1));
      setNote('');
    }
  }, [open, currentWeightKg]);

  if (!open) return null;

  const isHi = language === 'hinglish';
  const parsed = Number(weight);
  const isValid = !Number.isNaN(parsed) && parsed >= 30 && parsed <= 250;

  const adjust = (delta: number) => {
    const base = Number.isNaN(parsed) ? currentWeightKg : parsed;
    const next = Math.max(30, Math.min(250, Math.round((base + delta) * 10) / 10));
    setWeight(next.toFixed(1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onSaveWeight(Math.round(parsed * 10) / 10, note.trim() || undefined);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-weight-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-xl sm:rounded-2xl"
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <h3 id="log-weight-title" className="text-lg font-bold text-slate-900">
                {isHi ? 'Aaj ka Wajan Log Karein' : 'Log Today’s Weight'}
              </h3>
              <p className="text-xs text-slate-500">
                {isHi
                  ? `Target: ${targetWeightKg} kg · Offline bhi save hota hai`
                  : `Target: ${targetWeightKg} kg · Saved offline on your device`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <button
            type="button"
            onClick={() => adjust(-0.2)}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            aria-label="Decrease weight by 0.2 kg"
          >
            <Minus className="h-5 w-5" />
          </button>
          <div className="flex items-baseline gap-1.5">
            <input
              type="number"
              step="0.1"
              min="30"
              max="250"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="font-mono-tabular w-24 bg-transparent text-center text-3xl font-bold text-slate-900 focus:outline-none"
              aria-label="Weight in kg"
            />
            <span className="text-sm font-medium text-slate-500">kg</span>
          </div>
          <button
            type="button"
            onClick={() => adjust(0.2)}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
            aria-label="Increase weight by 0.2 kg"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4">
          <label htmlFor="weight-note" className="block text-xs font-medium text-slate-600">
            {isHi ? 'Chhota Note (Optional)' : 'Optional Note'}
          </label>
          <input
            id="weight-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={isHi ? 'Jaise: Subah khali pet check kiya' : 'e.g., Morning empty stomach check'}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className="mt-6 min-h-[48px] w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
        >
          {isHi ? 'Wajan Save Karein' : 'Save Weight Entry'}
        </button>
      </form>
    </div>
  );
};
