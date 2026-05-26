const SUBSCRIPTION_KEY = 'musasa-push-sub-v1';

export function isPushSupported() {
  return 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;
}

export function getPermission() {
  if (!('Notification' in window)) return 'denied';
  return Notification.permission;
}

export async function requestPermission() {
  if (!isPushSupported()) return 'unsupported';
  const result = await Notification.requestPermission();
  return result;
}

export function isSubscribed() {
  return localStorage.getItem(SUBSCRIPTION_KEY) === 'true';
}

export async function subscribe() {
  const perm = await requestPermission();
  if (perm !== 'granted') return { ok: false, reason: 'permission_denied' };
  localStorage.setItem(SUBSCRIPTION_KEY, 'true');
  return { ok: true };
}

export function unsubscribe() {
  localStorage.removeItem(SUBSCRIPTION_KEY);
}

export function sendLocalNotification(title, options = {}) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const n = new Notification(title, {
      icon: '/logo-192.png',
      badge: '/favicon-32.png',
      vibrate: [200, 100, 200],
      ...options
    });
    setTimeout(() => n.close(), 5000);
  } catch { }
}

export function scheduleNotification(title, delayMs = 3000) {
  setTimeout(() => sendLocalNotification(title), delayMs);
}
