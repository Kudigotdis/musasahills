import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useQueue } from './QueueContext';
import { runQueuedAction } from './queueRunner';

const SyncContext = createContext(null);

export function SyncProvider({ children }) {
  const { replayAll, size } = useQueue();
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const [syncState, setSyncState] = useState('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [lastReplay, setLastReplay] = useState(null);

  useEffect(() => {
    function goOnline() { setIsOnline(true); }
    function goOffline() { setIsOnline(false); }
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const value = useMemo(() => ({
    isOnline,
    syncState,
    lastSyncedAt,
    lastReplay,
    queueSize: size,
    async triggerSync() {
      if (!isOnline) {
        setSyncState('error');
        return { ok: false, message: 'Offline' };
      }
      setSyncState('syncing');
      const replay = await replayAll(runQueuedAction);
      setLastReplay(replay);
      setSyncState(replay.failed > 0 ? 'error' : 'ok');
      setLastSyncedAt(new Date().toISOString());
      return { ok: replay.failed === 0, replay };
    },
    markSyncError() {
      setSyncState('error');
    }
  }), [isOnline, syncState, lastSyncedAt, lastReplay, replayAll, size]);

  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
}

export function useSync() {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error('useSync must be used inside SyncProvider');
  return ctx;
}
