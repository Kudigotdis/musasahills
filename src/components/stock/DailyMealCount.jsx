import { useState, useReducer } from 'react';
import Button from '../shared/Button';
import { format } from 'date-fns';

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner'];

export default function DailyMealCount() {
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('musasa-meal-logs');
    return saved ? JSON.parse(saved) : [];
  });
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  function saveLogs(updated) {
    setLogs(updated);
    localStorage.setItem('musasa-meal-logs', JSON.stringify(updated));
    forceUpdate();
  }

  function logMeal(mealType) {
    const today = format(new Date(), 'yyyy-MM-dd');
    const existing = logs.find(l => l.date === today && l.meal === mealType);
    if (existing) {
      saveLogs(logs.map(l => l.date === today && l.meal === mealType ? { ...l, count: l.count + 1 } : l));
    } else {
      saveLogs([...logs, { date: today, meal: mealType, count: 1, timestamp: new Date().toISOString() }]);
    }
  }

  function undoLast(mealType) {
    const today = format(new Date(), 'yyyy-MM-dd');
    const existing = logs.find(l => l.date === today && l.meal === mealType);
    if (!existing) return;
    if (existing.count <= 1) {
      saveLogs(logs.filter(l => !(l.date === today && l.meal === mealType)));
    } else {
      saveLogs(logs.map(l => l.date === today && l.meal === mealType ? { ...l, count: l.count - 1 } : l));
    }
  }

  const today = format(new Date(), 'yyyy-MM-dd');
  const todayLogs = logs.filter(l => l.date === today);
  const recentLogs = [...logs].reverse().slice(0, 10);

  return (
    <section className="screen">
      <h2>Daily Meal Count</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 12 }}>Track meals served today for kitchen planning.</p>

      <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
        {MEAL_TYPES.map(meal => {
          const entry = todayLogs.find(l => l.meal === meal);
          return (
            <div key={meal} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', border: '1px solid var(--mh-border)', borderRadius: 8 }}>
              <span style={{ fontSize: '.85rem', fontWeight: 600 }}>{meal}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 700, minWidth: 30, textAlign: 'center' }}>{entry ? entry.count : 0}</span>
                <Button size="sm" variant="secondary" onClick={() => undoLast(meal)} disabled={!entry}>−</Button>
                <Button size="sm" variant="primary" onClick={() => logMeal(meal)}>+</Button>
              </div>
            </div>
          );
        })}
      </div>

      <h3 style={{ fontSize: '.82rem', margin: '0 0 6px', color: '#5a6c5f' }}>Recent Entries</h3>
      <div style={{ maxHeight: 200, overflowY: 'auto', fontSize: '.78rem' }}>
        {recentLogs.length === 0 && <p style={{ color: '#999', margin: 0 }}>No meals logged yet today.</p>}
        {recentLogs.map((l, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px solid var(--mh-border)' }}>
            <span>{l.date} — {l.meal}</span>
            <span style={{ fontWeight: 600 }}>{l.count} served</span>
          </div>
        ))}
      </div>
    </section>
  );
}
