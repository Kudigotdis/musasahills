const STORAGE_PREFIX = 'musasa-';

export function safeGet(key) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function safeSet(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    return true;
  } catch (e) {
    if (e.name === 'QuotaExceededError' || e.code === 22) {
      pruneOldItems();
      try {
        localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
        return true;
      } catch { return false; }
    }
    return false;
  }
}

export function safeRemove(key) {
  try {
    localStorage.removeItem(STORAGE_PREFIX + key);
  } catch { }
}

export function safeList() {
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) keys.push(k.slice(STORAGE_PREFIX.length));
    }
    return keys.sort();
  } catch { return []; }
}

export function getStorageUsage() {
  let total = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k) total += k.length + (localStorage.getItem(k) || '').length;
    }
  } catch { }
  return { chars: total, kb: Math.round(total / 102.4) / 10 };
}

export function isStorageLow(thresholdKb = 4000) {
  const { kb } = getStorageUsage();
  return kb > thresholdKb;
}

function pruneOldItems() {
  const entries = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        try { entries.push({ key: k, size: k.length + (localStorage.getItem(k) || '').length, updated: JSON.parse(localStorage.getItem(k)).updatedAt || '' }); } catch { entries.push({ key: k, size: k.length }); }
      }
    }
  } catch { return; }
  entries.sort((a, b) => a.updated < b.updated ? -1 : a.updated > b.updated ? 1 : 0);
  const toRemove = entries.slice(0, Math.max(1, Math.floor(entries.length / 4)));
  toRemove.forEach(e => { try { localStorage.removeItem(e.key); } catch { } });
}

export const session = {
  SESSION_KEY: 'musasa-session',
  TIMEOUT_MS: 30 * 60 * 1000,

  get() {
    const s = safeGet('session');
    if (!s) return null;
    if (Date.now() - s.loginAt > this.TIMEOUT_MS) {
      this.clear();
      return null;
    }
    return s;
  },

  set(staffId, name, role) {
    safeSet('session', { staffId, name, role, loginAt: Date.now() });
  },

  clear() {
    safeRemove('session');
  },

  isExpired() {
    const s = safeGet('session');
    return !s || Date.now() - s.loginAt > this.TIMEOUT_MS;
  },

  remaining() {
    const s = safeGet('session');
    if (!s) return 0;
    return Math.max(0, this.TIMEOUT_MS - (Date.now() - s.loginAt));
  }
};
