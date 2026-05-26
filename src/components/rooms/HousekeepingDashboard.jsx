import { useState } from 'react';
import { useHousekeepingTasks } from '../../hooks/useStaff';
import { useRooms } from '../../hooks/useRooms';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';
import Icon from '../shared/Icon';

export default function HousekeepingDashboard() {
  const allTasks = useHousekeepingTasks();
  const rooms = useRooms();
  const tasks = allTasks;

  const [checkedItems, setCheckedItems] = useState({});

  function toggleChecklist(taskId, itemIndex) {
    setCheckedItems(prev => {
      const key = `${taskId}-${itemIndex}`;
      return { ...prev, [key]: !prev[key] };
    });
  }

  return (
    <section className="screen">
      <h2>Housekeeping Dashboard</h2>
      {tasks.map(task => (
        <div key={task.id} style={{ marginBottom: 16, padding: 12, border: '1px solid var(--color-border-tertiary)', borderRadius: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span><strong>Room {task.roomId}</strong> · {task.taskType}</span>
            <span style={{ color: task.status === 'complete' ? '#2a5d3a' : '#b6964d', fontWeight: 600 }}>{task.status}</span>
          </div>
          {task.checklist?.map((item, i) => (
            <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '.82rem', padding: '4px 0' }}>
              <input type="checkbox" checked={!!checkedItems[`${task.id}-${i}`]} onChange={() => toggleChecklist(task.id, i)} />
              {item}
            </label>
          ))}
        </div>
      ))}
    </section>
  );
}
