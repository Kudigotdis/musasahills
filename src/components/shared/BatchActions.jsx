import { useState } from 'react';
import Icon from './Icon';

export default function BatchActions({ items, onAction, getLabel, keyField = 'id' }) {
  const [selected, setSelected] = useState(new Set());
  const [mode, setMode] = useState(false);

  function toggle(id) {
    setSelected(p => {
      const next = new Set(p);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function selectAll() {
    if (selected.size === items.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(items.map(i => i[keyField])));
    }
  }

  function clear() { setSelected(new Set()); setMode(false); }

  if (!mode) {
    return (
      <button className="batch-toggle" onClick={() => setMode(true)}>
        <Icon name="check-square" size={14} /> Select
      </button>
    );
  }

  return (
    <div className="batch-bar">
      <button className="batch-btn" onClick={selectAll}>
        {selected.size === items.length ? <Icon name="check-square" size={14} /> : <Icon name="square" size={14} />}
        {selected.size === items.length ? 'Deselect all' : 'Select all'}
      </button>
      <span className="batch-count">{selected.size} selected</span>
      <button className="batch-btn" onClick={() => { onAction('check_in', [...selected]); clear(); }} disabled={!selected.size}>
        <Icon name="refresh-cw" size={14} /> Check in
      </button>
      <button className="batch-btn" onClick={() => { onAction('cancel', [...selected]); clear(); }} disabled={!selected.size}>
        <Icon name="trash-2" size={14} /> Cancel
      </button>
      <button className="batch-btn" onClick={clear}>
        <Icon name="x" size={14} /> Done
      </button>
    </div>
  );
}
