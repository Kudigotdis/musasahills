import { useState, useEffect } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

const STORAGE_KEY = 'musasa-notices';

function loadNotices() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
}

function saveNotices(notices) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notices));
}

export default function NoticeBoard() {
  const [notices, setNotices] = useState(loadNotices);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [priority, setPriority] = useState('normal');

  function postNotice(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const notice = {
      id: Date.now(),
      title: title.trim(),
      body: body.trim(),
      priority,
      author: 'Admin User',
      createdAt: new Date().toISOString(),
      pinned: false
    };
    const updated = [notice, ...notices];
    saveNotices(updated);
    setNotices(updated);
    setTitle('');
    setBody('');
    setPriority('normal');
  }

  function togglePin(id) {
    const updated = notices.map(n => n.id === id ? { ...n, pinned: !n.pinned } : n);
    saveNotices(updated);
    setNotices(updated);
  }

  function removeNotice(id) {
    const updated = notices.filter(n => n.id !== id);
    saveNotices(updated);
    setNotices(updated);
  }

  const sorted = [...notices].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <section className="screen">
      <h2>Staff Notice Board</h2>

      <form onSubmit={postNotice} style={{ background: 'var(--mh-light)', borderRadius: 8, padding: 12, marginBottom: 12 }}>
        <input className="input-field" placeholder="Notice title" style={{ marginBottom: 6 }} value={title} onChange={e => setTitle(e.target.value)} />
        <textarea className="input-field" rows={2} placeholder="Notice body" style={{ marginBottom: 6 }} value={body} onChange={e => setBody(e.target.value)} />
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 6 }}>
          <select className="input-field" style={{ flex: 1 }} value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="normal">Normal</option>
            <option value="important">Important</option>
            <option value="urgent">Urgent</option>
          </select>
          <Button variant="primary" type="submit" size="sm">Post</Button>
        </div>
      </form>

      {sorted.length === 0 && <p style={{ color: '#5a6c5f', fontSize: '.82rem', textAlign: 'center', padding: 24 }}>No notices yet.</p>}

      {sorted.map(n => (
        <div key={n.id} style={{
          padding: '10px 12px', marginBottom: 8, borderRadius: 8, border: '1px solid var(--mh-border)',
          borderLeft: `4px solid ${n.priority === 'urgent' ? '#8d2727' : n.priority === 'important' ? '#d4a017' : 'var(--mh-green)'}`,
          background: n.pinned ? 'var(--mh-light)' : 'transparent'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <strong style={{ fontSize: '.82rem' }}>{n.title} {n.pinned && '📌'}</strong>
            <span style={{ fontSize: '.68rem', color: '#5a6c5f' }}>{new Date(n.createdAt).toLocaleDateString()}</span>
          </div>
          {n.body && <p style={{ fontSize: '.78rem', color: '#444', marginBottom: 6 }}>{n.body}</p>}
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: '.68rem', color: '#5a6c5f' }}>By {n.author}</span>
            <Button size="sm" variant="ghost" onClick={() => togglePin(n.id)}>{n.pinned ? 'Unpin' : 'Pin'}</Button>
            <Button size="sm" variant="ghost" onClick={() => removeNotice(n.id)}>Delete</Button>
          </div>
        </div>
      ))}
    </section>
  );
}
