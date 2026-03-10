import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllBookmarks, deleteBookmark } from '../api/client';
import type { Bookmark } from '../api/client';

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function Bookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllBookmarks()
      .then(setBookmarks)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    await deleteBookmark(id);
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  if (loading) return <div className="page-message"><span className="spinner" /> Loading...</div>;

  // Group by courseId
  const grouped: Record<string, Bookmark[]> = {};
  for (const bm of bookmarks) {
    if (!grouped[bm.courseId]) grouped[bm.courseId] = [];
    grouped[bm.courseId].push(bm);
  }

  return (
    <section className="bookmarks-page">
      <h2>My Bookmarks</h2>
      <p className="courses-subtitle">All your saved bookmarks organized by course.</p>

      {bookmarks.length === 0 ? (
        <div className="page-message">
          No bookmarks yet. Bookmark key moments while watching videos.
        </div>
      ) : (
        Object.entries(grouped).map(([cId, bms]) => (
          <div key={cId} className="bookmarks-group">
            <h4 className="bookmarks-group-title">Course: {cId.slice(0, 8)}...</h4>
            {bms.map((bm) => (
              <div key={bm.id} className="bookmark-item">
                <Link
                  to={`/courses/${bm.courseId}/play/${encodeURIComponent(bm.videoId)}`}
                  className="bookmark-info"
                >
                  <span className="bookmark-timestamp">{formatTime(bm.timestamp)}</span>
                  <span className="bookmark-label">{bm.label || 'Untitled bookmark'}</span>
                </Link>
                <div className="bookmark-actions">
                  <button onClick={() => handleDelete(bm.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </section>
  );
}
