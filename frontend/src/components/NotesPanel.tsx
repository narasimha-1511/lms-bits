import { useState } from 'react';
import type { Note } from '../api/client';

interface NotesPanelProps {
  notes: Note[];
  currentTime: number;
  onAdd: (content: string, timestamp: number) => Promise<void>;
  onUpdate: (noteId: string, content: string) => Promise<void>;
  onDelete: (noteId: string) => Promise<void>;
  onSeek: (time: number) => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function NotesPanel({ notes, currentTime, onAdd, onUpdate, onDelete, onSeek }: NotesPanelProps) {
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    if (!content.trim()) return;
    setSaving(true);
    await onAdd(content.trim(), Math.floor(currentTime));
    setContent('');
    setSaving(false);
  };

  const handleUpdate = async (noteId: string) => {
    if (!editContent.trim()) return;
    setSaving(true);
    await onUpdate(noteId, editContent.trim());
    setEditingId(null);
    setSaving(false);
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  return (
    <div className="notes-panel">
      <div className="note-input-group">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`Add a note at ${formatTime(currentTime)}...`}
        />
        <button className="btn btn-primary btn-sm" onClick={handleAdd} disabled={saving || !content.trim()}>
          Add
        </button>
      </div>

      {notes.map((note) => (
        <div key={note.id} className="note-item">
          <div className="note-item-header">
            <span className="note-timestamp-badge" onClick={() => onSeek(note.timestamp)}>
              {formatTime(note.timestamp)}
            </span>
            <div className="note-item-actions">
              <button onClick={() => startEdit(note)}>Edit</button>
              <button onClick={() => onDelete(note.id)}>Del</button>
            </div>
          </div>
          {editingId === note.id ? (
            <div className="note-input-group">
              <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} />
              <button className="btn btn-primary btn-sm" onClick={() => handleUpdate(note.id)} disabled={saving}>
                Save
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </div>
          ) : (
            <div className="note-item-content">{note.content}</div>
          )}
        </div>
      ))}

      {notes.length === 0 && (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textAlign: 'center' }}>
          No notes yet. Add one while watching the video.
        </p>
      )}
    </div>
  );
}
