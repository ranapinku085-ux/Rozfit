import React, { useState } from 'react';
import {
  Bell,
  BellRing,
  CalendarPlus,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { Language, NotificationSchedule } from '../types';
import {
  downloadDailyCalendarICS,
  requestNotificationAccess,
  sendTestOfflineNotification,
} from '../utils/offlineNotifications';
import { PWAInstallButton } from './PWAInstallButton';

interface RemindersViewProps {
  language: Language;
  schedule: NotificationSchedule;
  onUpdateSchedule: (next: NotificationSchedule) => void;
}

export const RemindersView: React.FC<RemindersViewProps> = ({
  language,
  schedule,
  onUpdateSchedule,
}) => {
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported'
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  const isHi = language === 'hinglish';

  const handleToggleReminders = async () => {
    if (!schedule.enabled) {
      const perm = await requestNotificationAccess();
      setPermission(perm);
      if (perm === 'granted') {
        onUpdateSchedule({ ...schedule, enabled: true });
        setFeedback(
          isHi
            ? 'Daily Offline Notifications chalu ho gayi hain!'
            : 'Daily offline notifications are now active!'
        );
      } else if (perm === 'denied') {
        setFeedback(
          isHi
            ? 'Browser settings mein notification permission block hai. Kripya Allow karein ya neeche Calendar Alarm download karein.'
            : 'Notifications are blocked in browser settings. Enable them there or use the offline Calendar Alarm below.'
        );
      } else {
        onUpdateSchedule({ ...schedule, enabled: true });
      }
    } else {
      onUpdateSchedule({ ...schedule, enabled: false });
      setFeedback(
        isHi ? 'Daily reminders band kiye gaye.' : 'Daily reminders paused.'
      );
    }
  };

  const handleTestNotification = async () => {
    const ok = await sendTestOfflineNotification(language);
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
    }
    if (ok) {
      setFeedback(
        isHi
          ? 'Test notification bhej diya gaya! Mobile data OFF karke bhi aap ise test kar sakte hain.'
          : 'Test notification triggered via local Service Worker! Try turning mobile data OFF to test offline delivery.'
      );
    } else {
      setFeedback(
        isHi
          ? 'Notification dikhane ke liye permission allow karein, ya neeche Calendar Alarm (.ics) add karein.'
          : 'Please allow browser notification permission, or add the offline .ics Calendar Alarm below.'
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Explanation Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-emerald-700">
              {isHi
                ? 'Offline Service Worker + Local Alarm Engine'
                : 'Offline Service Worker + Local Alarm Engine'}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {isHi
                ? 'Daily Notifications (Data ON ho ya OFF)'
                : 'Daily Notifications — Online or Offline'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              {isHi
                ? 'Aapka reminder schedule aapke phone ke andar hi save hota hai, isliye mobile data ya Wi-Fi band hone par bhi daily alert aur naya task kaam karta hai.'
                : 'Your reminder schedule and daily task generator live directly inside your device, so daily alerts and new workouts work even when mobile data is OFF.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleToggleReminders()}
            className={`inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
              schedule.enabled && permission === 'granted'
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <Bell className="h-4 w-4" />
            <span>
              {schedule.enabled && permission === 'granted'
                ? isHi
                  ? 'Daily Alerts ON Hain'
                  : 'Daily Alerts Enabled'
                : isHi
                  ? 'Daily Alerts Chalu Karein'
                  : 'Enable Daily Alerts'}
            </span>
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>{feedback}</span>
          </div>
        )}
      </section>

      {/* Time Schedule & Test Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-emerald-700" />
              <h2 className="text-lg font-bold text-slate-900">
                {isHi ? 'Rozana Notification Time Set Karein' : 'Daily Reminder Times'}
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Permission:{' '}
              <strong className="text-slate-900">
                {permission === 'granted'
                  ? isHi
                    ? 'Allowed'
                    : 'Granted'
                  : permission === 'denied'
                    ? isHi
                      ? 'Blocked'
                      : 'Blocked'
                    : isHi
                      ? 'Pending'
                      : 'Not Set'}
              </strong>
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {[
              {
                key: 'morningTime' as const,
                titleEn: 'Morning New Task & Exercise',
                titleHi: 'Subah Naya Task aur Exercise',
                descEn: 'Reminds you of today’s fresh workout & morning drink.',
                descHi: 'Aaj ka naya exercise aur subah ka nimbu-jeera paani yaad dilata hai.',
              },
              {
                key: 'mealTime' as const,
                titleEn: 'Afternoon Diet & Hydration Check',
                titleHi: 'Dopahar ka Diet aur Paani Check',
                descEn: 'Balanced lunch portion & water reminder.',
                descHi: 'Lunch mein salad aur paani peene ka reminder.',
              },
              {
                key: 'eveningTime' as const,
                titleEn: 'Evening Weight & Streak Check-in',
                titleHi: 'Shaam Wajan aur Streak Log',
                descEn: 'Quick prompt to check off today’s progress.',
                descHi: 'Aaj ke poore tasks tick karne aur streak bachane ka alert.',
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {isHi ? item.titleHi : item.titleEn}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {isHi ? item.descHi : item.descEn}
                  </p>
                </div>
                <input
                  type="time"
                  value={schedule[item.key]}
                  onChange={(e) =>
                    onUpdateSchedule({
                      ...schedule,
                      [item.key]: e.target.value,
                    })
                  }
                  aria-label={item.titleEn}
                  className="font-mono-tabular min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none shrink-0"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => void handleTestNotification()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <BellRing className="h-4 w-4" />
              <span>
                {isHi
                  ? 'Abhi Test Notification Bhejein (Offline)'
                  : 'Send Test Notification Now (Offline)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => downloadDailyCalendarICS(schedule, language)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <CalendarPlus className="h-4 w-4 text-slate-700" />
              <span>
                {isHi
                  ? 'Phone Calendar Daily Alarm (.ics) Download Karein'
                  : 'Add Daily Phone Calendar Alarm (.ics)'}
              </span>
            </button>
          </div>
        </section>

        {/* How Offline Mode + Install Works */}
        <aside className="space-y-6 lg:col-span-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <WifiOff className="h-4 w-4 text-emerald-700" />
              <h2 className="text-base font-bold text-slate-900">
                {isHi
                  ? 'Mobile Data OFF hone par kaise chalta hai?'
                  : 'How Offline Reminders Work'}
              </h2>
            </div>

            <ol className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
              <li className="flex gap-2.5">
                <span className="font-mono-tabular font-bold text-emerald-700">01.</span>
                <span>
                  <strong className="text-slate-900">
                    {isHi ? 'Offline App Install Karein:' : 'Install RozFit to Home Screen:'}
                  </strong>{' '}
                  {isHi
                    ? 'App aur 60+ din ke exercises/diet aapke phone mein cache ho jaate hain. Internet ki zaroorat nahi.'
                    : 'All workouts, diet plans, and charts are cached locally on your phone with zero data usage.'}
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono-tabular font-bold text-emerald-700">02.</span>
                <span>
                  <strong className="text-slate-900">
                    {isHi ? 'Local Service Worker Alerts:' : 'Local Service Worker Background Sync:'}
                  </strong>{' '}
                  {isHi
                    ? 'Aapka time table phone ke IndexedDB mein store rehta hai, jo offline hone par bhi notification trigger karta hai.'
                    : 'Your schedule lives in local IndexedDB so the Service Worker triggers reminders without server push.'}
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="font-mono-tabular font-bold text-emerald-700">03.</span>
                <span>
                  <strong className="text-slate-900">
                    {isHi ? '100% Guaranteed Phone Alarm (.ics):' : 'Guaranteed Native Alarm (.ics):'}
                  </strong>{' '}
                  {isHi
                    ? 'Agar phone battery-saver browser ko band kar de, toh upar wala .ics button aapke phone ke Calendar mein roz ka offline alarm set kar deta hai.'
                    : 'For strict battery-saver phones or iOS, downloading the .ics file sets a recurring native OS alarm that rings even if the browser is closed.'}
                </span>
              </li>
            </ol>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Smartphone className="h-4 w-4 text-emerald-700" />
                <span>
                  {isHi ? 'Step 1: Phone par App Install Karein' : 'Install for Full Offline Mode'}
                </span>
              </div>
              <PWAInstallButton language={language} variant="primary" />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {isHi ? '100% Private & Local Data' : '100% Private On-Device Storage'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {isHi
                    ? 'Aapka wajan, exercise aur diet history kisi server par upload nahi hoti—sab kuch aapke phone mein safe rehta hai.'
                    : 'Your weight logs, streaks, and schedule stay privately on your device with no account or internet required.'}
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
