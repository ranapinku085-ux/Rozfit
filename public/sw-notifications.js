// RozFit Offline Notification Engine for Service Worker
// Runs inside the Service Worker context so notifications work even when mobile data is OFF.

const SW_DB_NAME = 'rozfit_sw_db';
const SW_STORE_NAME = 'schedules';
const SW_KEY = 'daily_schedule';

function openScheduleDb() {
  return new Promise((resolve, reject) => {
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

async function getSavedSchedule() {
  try {
    const db = await openScheduleDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(SW_STORE_NAME, 'readonly');
      const store = tx.objectStore(SW_STORE_NAME);
      const getReq = store.get(SW_KEY);
      getReq.onsuccess = () => resolve(getReq.result || null);
      getReq.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function saveSchedule(data) {
  try {
    const db = await openScheduleDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(SW_STORE_NAME, 'readwrite');
      const store = tx.objectStore(SW_STORE_NAME);
      store.put(data, SW_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore IDB write error in restricted contexts
  }
}

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseMinutes(hhmm) {
  if (!hhmm || typeof hhmm !== 'string') return 9999;
  const parts = hhmm.split(':');
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (Number.isNaN(h) || Number.isNaN(m)) return 9999;
  return h * 60 + m;
}

async function checkAndFireDueNotifications() {
  const schedule = await getSavedSchedule();
  if (!schedule || !schedule.enabled) return;

  const today = getTodayDateString();
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const lastSent = schedule.lastSent || {};
  const isHinglish = schedule.language === 'hinglish';

  const slots = [
    {
      id: 'morning',
      time: schedule.morningTime || '07:00',
      title: isHinglish
        ? 'RozFit: Aaj ka Naya Weight-Loss Task!'
        : 'RozFit: Your New Daily Weight-Loss Task',
      body: isHinglish
        ? `${schedule.todayExercise || '15-min Simple Home Workout'} aur subah ka diet plan taiyaar hai. Offline bhi kaam karta hai!`
        : `Today's mission: ${schedule.todayExercise || '15-min Simple Home Workout'}. Open RozFit to start (works offline!).`,
    },
    {
      id: 'meal',
      time: schedule.mealTime || '13:00',
      title: isHinglish
        ? 'RozFit: Dopahar ke Diet ka Time'
        : 'RozFit: Balanced Lunch & Water Check',
      body: isHinglish
        ? `${schedule.todayMeal || 'Protein + Salad bowl'} lein aur paani peena na bhulein.`
        : `Stay on track with today's meal: ${schedule.todayMeal || 'Balanced Protein Bowl'} and hydrate!`,
    },
    {
      id: 'evening',
      time: schedule.eveningTime || '20:30',
      title: isHinglish
        ? 'RozFit: Aaj ka Wajan & Progress Log Karein'
        : 'RozFit: Log Today’s Weight & Streak',
      body: isHinglish
        ? `Apna aaj ka task complete mark karein aur ${schedule.streak || 0}-din ki streak bachayein.`
        : `Mark today's checklist complete and protect your ${schedule.streak || 0}-day streak!`,
    },
  ];

  let updated = false;
  for (const slot of slots) {
    const targetMinutes = parseMinutes(slot.time);
    const alreadySentToday = lastSent[slot.id] === today;
    if (!alreadySentToday && currentMinutes >= targetMinutes) {
      try {
        await self.registration.showNotification(slot.title, {
          body: slot.body,
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: `rozfit-${slot.id}-${today}`,
          renotify: false,
          requireInteraction: false,
          data: { url: '/', slot: slot.id },
        });
        lastSent[slot.id] = today;
        updated = true;
      } catch {
        // Notification permission may not be granted
      }
    }
  }

  if (updated) {
    await saveSchedule({ ...schedule, lastSent });
  }
}

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'rozfit-daily-check') {
    event.waitUntil(checkAndFireDueNotifications());
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'rozfit-daily-check') {
    event.waitUntil(checkAndFireDueNotifications());
  }
});

self.addEventListener('message', (event) => {
  const payload = event.data;
  if (!payload || typeof payload !== 'object') return;

  if (payload.type === 'SAVE_SCHEDULE') {
    event.waitUntil(
      saveSchedule(payload.schedule).then(() => checkAndFireDueNotifications())
    );
  } else if (payload.type === 'CHECK_DUE_NOTIFICATIONS') {
    event.waitUntil(checkAndFireDueNotifications());
  } else if (payload.type === 'TRIGGER_TEST_NOTIFICATION') {
    const isHinglish = payload.language === 'hinglish';
    event.waitUntil(
      self.registration.showNotification(
        isHinglish
          ? 'RozFit Offline Alert Active Hai!'
          : 'RozFit Offline Notification Ready!',
        {
          body: isHinglish
            ? 'Mobile data OFF hone par bhi aapka daily exercise & diet task ready rahega.'
            : 'Daily workout & diet reminders work seamlessly even when your mobile data is OFF.',
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: 'rozfit-test-alert',
          renotify: true,
          data: { url: '/' },
        }
      )
    );
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow('/');
      }
      return undefined;
    })
  );
});
