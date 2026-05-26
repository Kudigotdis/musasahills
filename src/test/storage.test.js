import { describe, it, expect, beforeEach, vi } from 'vitest';
import { safeGet, safeSet, safeRemove, safeList, getStorageUsage, isStorageLow, session } from '../lib/storage';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('safeGet / safeSet', () => {
  it('round-trips a value', () => {
    expect(safeSet('testkey', { a: 1 })).toBe(true);
    expect(safeGet('testkey')).toEqual({ a: 1 });
  });

  it('returns null for missing key', () => {
    expect(safeGet('nonexistent')).toBeNull();
  });

  it('handles JSON parse error gracefully', () => {
    localStorage.setItem('musasa-bad', '{broken');
    expect(safeGet('bad')).toBeNull();
  });

  it('handles localStorage quota error', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; });
    const result = safeSet('anything', 1);
    expect(result).toBe(false);
  });
});

describe('safeRemove', () => {
  it('removes a key', () => {
    safeSet('rkey', 1);
    safeRemove('rkey');
    expect(safeGet('rkey')).toBeNull();
  });

  it('does not throw for missing key', () => {
    expect(() => safeRemove('noexist')).not.toThrow();
  });
});

describe('safeList', () => {
  it('returns all musasa-prefixed keys', () => {
    safeSet('a', 1);
    safeSet('b', 2);
    localStorage.setItem('other-key', 'x');
    const list = safeList();
    expect(list).toContain('a');
    expect(list).toContain('b');
    expect(list).not.toContain('other-key');
  });
});

describe('getStorageUsage / isStorageLow', () => {
  it('reports usage', () => {
    safeSet('data', 'x'.repeat(100));
    const usage = getStorageUsage();
    expect(usage.chars).toBeGreaterThan(100);
    expect(usage.kb).toBeGreaterThan(0);
  });

  it('isStorageLow returns false for small data', () => {
    expect(isStorageLow(9999)).toBe(false);
  });
});

describe('session', () => {
  it('set and get round-trip', () => {
    session.set('s1', 'Admin', 'admin');
    const s = session.get();
    expect(s).not.toBeNull();
    expect(s.name).toBe('Admin');
    expect(s.role).toBe('admin');
  });

  it('returns null after clearing', () => {
    session.set('s1', 'Admin', 'admin');
    session.clear();
    expect(session.get()).toBeNull();
  });

  it('returns null for expired session', () => {
    vi.useFakeTimers();
    session.set('s1', 'Admin', 'admin');
    vi.advanceTimersByTime(31 * 60 * 1000);
    expect(session.get()).toBeNull();
    vi.useRealTimers();
  });

  it('isExpired returns false for active session', () => {
    session.set('s1', 'Admin', 'admin');
    expect(session.isExpired()).toBe(false);
  });

  it('remaining returns positive number', () => {
    session.set('s1', 'Admin', 'admin');
    expect(session.remaining()).toBeGreaterThan(0);
  });
});
