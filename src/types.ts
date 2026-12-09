export type Language = 'en' | 'hinglish';
export type DietPreference = 'veg' | 'eggetarian' | 'nonveg';
export type FitnessLevel = 'beginner' | 'moderate' | 'active';
export type AppTab = 'today' | 'workouts' | 'progress' | 'alerts';

export interface UserProfile {
  name: string;
  currentWeightKg: number;
  startWeightKg: number;
  targetWeightKg: number;
  heightCm: number;
  dailyWaterTargetGlasses: number;
  dietPref: DietPreference;
  level: FitnessLevel;
  language: Language;
  joinedDateStr: string;
}

export interface ExerciseItem {
  id: string;
  category: 'warmup' | 'cardio' | 'core' | 'cooldown';
  nameEn: string;
  nameHi: string;
  durationMin: number;
  repsOrNoteEn: string;
  repsOrNoteHi: string;
  caloriesBurn: number;
  stepsEn: string[];
  stepsHi: string[];
}

export type MealSlot = 'morning_drink' | 'breakfast' | 'lunch' | 'evening_snack' | 'dinner';

export interface MealItem {
  slot: MealSlot;
  titleEn: string;
  titleHi: string;
  portionEn: string;
  portionHi: string;
  calories: number;
  proteinG: number;
  tipEn: string;
  tipHi: string;
}

export interface DailyMission {
  dateStr: string;
  dayNumber: number;
  themeEn: string;
  themeHi: string;
  focusEn: string;
  focusHi: string;
  bonusHabitEn: string;
  bonusHabitHi: string;
  targetSteps: number;
  exercises: ExerciseItem[];
  meals: MealItem[];
  totalBurnKcal: number;
  totalDietKcal: number;
}

export interface DailyLog {
  dateStr: string;
  completedExerciseIds: string[];
  completedMealSlots: MealSlot[];
  waterGlasses: number;
  bonusDone: boolean;
  stepsLogged: number;
  completedAt?: string;
}

export interface WeightEntry {
  dateStr: string;
  weightKg: number;
  note?: string;
}

export interface NotificationSchedule {
  enabled: boolean;
  morningTime: string;
  mealTime: string;
  eveningTime: string;
  lastSent: Record<string, string>;
}
