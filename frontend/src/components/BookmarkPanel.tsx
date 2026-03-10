import { useState } from 'react';
import type { Bookmark } from '../api/client';

interface BookmarkPanelProps {
  bookmarks: Bookmark[];
  currentTime: number;
  onAdd: (timestamp: number, label: string) => Promise<void>;
  onDelete: (bookmarkId: string) => Promise<void>;
  onSeek: (time: number) => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function BookmarkPanel({ bookmarks, currentTime, onAdd, onDelete, onSeek }: BookmarkPanelProps) {
  const [label, setLabel] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    setSaving(true);
    await onAdd(Math.floor(currentTime), label.trim());
    setLabel('');
    setSaving(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder={`Bookmark at ${formatTime(currentTime)}...`}
          style={{
            flex: 1,
            padding: '0.5rem 0.75rem',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-input)',
            fontFamily: 'inherit',
            fontSize: '0.875rem',
            color: 'var(--text-primary)',
          }}
        />
        <button className="btn btn-primary btn-sm" onClick={handleAdd} disabled={saving}>
          Bookmark
        </button>
      </div>

      {bookmarks.map((bm) => (
        <div key={bm.id} className="bookmark-item">
          <div className="bookmark-info" onClick={() => onSeek(bm.timestamp)}>
            <span className="bookmark-timestamp">{formatTime(bm.timestamp)}</span>
            <span className="bookmark-label">{bm.label || 'Untitled bookmark'}</span>
          </div>
          <div className="bookmark-actions">
            <button onClick={() => onDelete(bm.id)}>Remove</button>
          </div>
        </div>
      ))}

      {bookmarks.length === 0 && (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textAlign: 'center' }}>
          No bookmarks yet. Click "Bookmark" to save the current position.
        </p>
      )}
    </div>
  );
}
