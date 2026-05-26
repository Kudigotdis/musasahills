import { createContext, useContext, useMemo, useState } from 'react';

const KEY = 'musasa-offline-queue-v1';
const QueueContext = createContext(null);

function loadQueue() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function QueueProvider({ children }) {
  const [queue, setQueue] = useState(() => loadQueue());

  function persist(next) {
    setQueue(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  const value = useMemo(() => ({
    queue,
    size: queue.length,
    enqueue(action) {
      const item = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: new Date().toISOString(),
        type: action.type || 'unknown',
        payload: action.payload || {}
      };
      persist([...queue, item]);
      return item;
    },
    clear() {
      persist([]);
    },
    removeById(id) {
      persist(queue.filter((q) => q.id !== id));
    },
    async replayAll(runAction) {
      const snapshot = [...queue];
      const failed = [];
      for (const item of snapshot) {
        try {
          await runAction(item);
        } catch {
          failed.push(item);
        }
      }
      persist(failed);
      return { processed: snapshot.length, failed: failed.length };
    }
  }), [queue]);

  return <QueueContext.Provider value={value}>{children}</QueueContext.Provider>;
}

export function useQueue() {
  const ctx = useContext(QueueContext);
  if (!ctx) throw new Error('useQueue must be used inside QueueProvider');
  return ctx;
}