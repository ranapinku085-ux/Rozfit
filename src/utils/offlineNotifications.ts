import { Language, NotificationSchedule } from '../types';

const SW_DB_NAME = 'rozfit_sw_db';
const SW_STORE_NAME = 'schedules';
const SW_KEY = 'daily_schedule';

export interface SwSchedulePayload extends NotificationSchedule {
  language: Language;
  streak: number;
  todayExercise: string;
  todayMeal: string;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(SW_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(SW_STORE_NAME)) {
        db.createObjectStore(SW_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function syncScheduleToServiceWorker(payload: SwSchedulePayload): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(SW_STORE_NAME, 'readwrite');
      tx.objectStore(SW_STORE_NAME).put(payload, SW_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Fallback gracefully
  }

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      reg.active?.postMessage({ type: 'SAVE_SCHEDULE', schedule: payload });

      // Attempt to register Periodic Background Sync for offline background checks (Chrome Android PWA)
      const periodicReg = reg as ServiceWorkerRegistration & {
        periodicSync?: {
          register: (tag: string, options: { minInterval: number }) => Promise<void>;
        };
      };
      if (payload.enabled && periodicReg.periodicSync) {
        await periodicReg.periodicSync.register('rozfit-daily-check', {
          minInterval: 12 * 60 * 60 * 1000,
        });
      }
    } catch {
      // Periodic sync permission may not be granted until installed
    }
  }
}

export async function requestNotificationAccess(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') {
    return 'granted';
  }
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return Notification.permission;
  }
}

export async function triggerDueCheckNow(): Promise<void> {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      reg.active?.postMessage({ type: 'CHECK_DUE_NOTIFICATIONS' });
      return;
    } catch {
      // Fallback below
    }
  }
}

export async function sendTestOfflineNotification(language: Language): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;

  const perm = await requestNotificationAccess();
  if (perm !== 'granted') return false;

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      if (reg.active) {
        reg.active.postMessage({ type: 'TRIGGER_TEST_NOTIFICATION', language });
        return true;
      }
      await reg.showNotification(
        language === 'hinglish'
          ? 'RozFit Offline Alert Active Hai!'
          : 'RozFit Offline Notification Ready!',
        {
          body:
            language === 'hinglish'
              ? 'Mobile data OFF hone par bhi aapka daily exercise & diet task ready rahega.'
              : 'Daily workout & diet reminders work seamlessly even when your mobile data is OFF.',
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: 'rozfit-test-alert',
        }
      );
      return true;
    } catch {
      // Fall back to direct Notification constructor
    }
  }

  try {
    new Notification(
      language === 'hinglish'
        ? 'RozFit Offline Alert Active Hai!'
        : 'RozFit Offline Notification Ready!',
      {
        body:
          language === 'hinglish'
            ? 'Mobile data OFF hone par bhi aapka daily exercise & diet task ready rahega.'
            : 'Daily workout & diet reminders work seamlessly even when your mobile data is OFF.',
        icon: '/pwa-192x192.png',
      }
    );
    return true;
  } catch {
    return false;
  }
}

export function downloadDailyCalendarICS(
  schedule: NotificationSchedule,
  language: Language
): void {
  const [hourStr, minStr] = (schedule.morningTime || '07:00').split(':');
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const dtStart = `${y}${m}${d}T${hourStr.padStart(2, '0')}${minStr.padStart(2, '0')}00`;

  const summary =
    language === 'hinglish'
      ? 'RozFit: Aaj ka Weight-Loss Task & Diet'
      : 'RozFit: Daily Weight-Loss Exercise & Diet';
  const description =
    language === 'hinglish'
      ? 'RozFit app kholein (offline bhi chalta hai) aur aaj ka naya exercise aur diet task complete karein.'
      : 'Open RozFit (works 100% offline) to complete today’s new exercise and diet mission.';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//RozFit//Daily Weight Loss Coach//EN',
    'BEGIN:VEVENT',
    `UID:rozfit-daily-${y}${m}${d}@rozfit.app`,
    `DTSTAMP:${dtStart}`,
    `DTSTART:${dtStart}`,
    'RRULE:FREQ=DAILY',
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${summary}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'rozfit-daily-alarm.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
