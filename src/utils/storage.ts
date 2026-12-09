import {
  DailyLog,
  NotificationSchedule,
  UserProfile,
  WeightEntry,
} from '../types';
import { getDateString } from '../data/dailyPlans';

const PROFILE_KEY = 'rozfit_profile_v1';
const LOGS_KEY = 'rozfit_logs_v1';
const WEIGHTS_KEY = 'rozfit_weights_v1';
const SCHEDULE_KEY = 'rozfit_schedule_v1';

export function getDefaultProfile(): UserProfile {
  return {
    name: 'Friend',
    currentWeightKg: 76.5,
    startWeightKg: 78.0,
    targetWeightKg: 68.0,
    heightCm: 168,
    dailyWaterTargetGlasses: 8,
    dietPref: 'veg',
    level: 'beginner',
    language: 'en',
    joinedDateStr: getDateString(-5),
  };
}

export function getDefaultWeightHistory(): WeightEntry[] {
  return [
    { dateStr: getDateString(-5), weightKg: 78.0, note: 'Starting weight' },
    { dateStr: getDateString(-3), weightKg: 77.4 },
    { dateStr: getDateString(-1), weightKg: 76.8 },
    { dateStr: getDateString(0), weightKg: 76.5 },
  ];
}

export function getDefaultSchedule(): NotificationSchedule {
  return {
    enabled: false,
    morningTime: '07:00',
    mealTime: '13:00',
    eveningTime: '20:30',
    lastSent: {},
  };
}

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return getDefaultProfile();
    return { ...getDefaultProfile(), ...JSON.parse(raw) };
  } catch {
    return getDefaultProfile();
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors
  }
}

export function loadDailyLogs(): Record<string, DailyLog> {
  try {
    const raw = localStorage.getItem(LOGS_KEY);
    if (!raw) {
      // Seed 3 prior days of gentle progress so the streak & progress views feel alive immediately
      const seed: Record<string, DailyLog> = {
        [getDateString(-3)]: {
          dateStr: getDateString(-3),
          completedExerciseIds: ['wu_arm_circles', 'ca_brisk_march', 'co_wall_pushups', 'cd_deep_stretch'],
          completedMealSlots: ['morning_drink', 'breakfast', 'lunch', 'evening_snack', 'dinner'],
          waterGlasses: 8,
          bonusDone: true,
          stepsLogged: 6800,
          completedAt: getDateString(-3),
        },
        [getDateString(-2)]: {
          dateStr: getDateString(-2),
          completedExerciseIds: ['wu_cat_cow', 'ca_jumping_jacks', 'co_glute_bridge', 'cd_child_pose'],
          completedMealSlots: ['morning_drink', 'breakfast', 'lunch', 'dinner'],
          waterGlasses: 7,
          bonusDone: true,
          stepsLogged: 7200,
          completedAt: getDateString(-2),
        },
        [getDateString(-1)]: {
          dateStr: getDateString(-1),
          completedExerciseIds: ['wu_inchworm', 'ca_high_knees', 'co_bird_dog', 'cd_deep_stretch'],
          completedMealSlots: ['morning_drink', 'breakfast', 'lunch', 'evening_snack', 'dinner'],
          waterGlasses: 8,
          bonusDone: true,
          stepsLogged: 7450,
          completedAt: getDateString(-1),
        },
      };
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveDailyLogs(logs: Record<string, DailyLog>): void {
  try {
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  } catch {
    // Ignore quota errors
  }
}

export function getOrCreateDayLog(logs: Record<string, DailyLog>, dateStr: string): DailyLog {
  return (
    logs[dateStr] || {
      dateStr,
      completedExerciseIds: [],
      completedMealSlots: [],
      waterGlasses: 0,
      bonusDone: false,
      stepsLogged: 0,
    }
  );
}

export function loadWeightHistory(): WeightEntry[] {
  try {
    const raw = localStorage.getItem(WEIGHTS_KEY);
    if (!raw) return getDefaultWeightHistory();
    const parsed = JSON.parse(raw) as WeightEntry[];
    return parsed.sort((a, b) => a.dateStr.localeCompare(b.dateStr));
  } catch {
    return getDefaultWeightHistory();
  }
}

export function saveWeightHistory(entries: WeightEntry[]): void {
  try {
    const sorted = [...entries].sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    localStorage.setItem(WEIGHTS_KEY, JSON.stringify(sorted));
  } catch {
    // Ignore quota errors
  }
}

export function loadNotificationSchedule(): NotificationSchedule {
  try {
    const raw = localStorage.getItem(SCHEDULE_KEY);
    if (!raw) return getDefaultSchedule();
    return { ...getDefaultSchedule(), ...JSON.parse(raw) };
  } catch {
    return getDefaultSchedule();
  }
}

export function saveNotificationSchedule(schedule: NotificationSchedule): void {
  try {
    localStorage.setItem(SCHEDULE_KEY, JSON.stringify(schedule));
  } catch {
    // Ignore quota errors
  }
}

export function computeStreak(logs: Record<string, DailyLog>): number {
  let streak = 0;
  // Check today first; if today has >=2 exercises or >=3 meals done, count today, then go backward
  const todayStr = getDateString(0);
  const todayLog = logs[todayStr];
  const isDone = (log?: DailyLog) => {
    if (!log) return false;
    return log.completedExerciseIds.length >= 2 || log.completedMealSlots.length >= 3;
  };

  if (isDone(todayLog)) {
    streak += 1;
  }

  for (let i = 1; i <= 120; i++) {
    const dStr = getDateString(-i);
    if (isDone(logs[dStr])) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}
