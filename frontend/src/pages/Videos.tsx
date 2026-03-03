import { useEffect, useState } from 'react';
import { listVideos } from '../api/client';
import { VideoCard } from '../components/VideoCard';
import type { Video } from '../types/video';

export function Videos() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listVideos()
      .then(setVideos)
      .catch((err) => setError(err.message || 'Failed to load videos'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-message">Loading videos…</div>;
  if (error) return <div className="page-message error">Error: {error}</div>;
  if (videos.length === 0) return <div className="page-message">No videos yet. Upload one to get started.</div>;

  return (
    <section className="videos-page">
      <h2>Videos</h2>
      <div className="video-grid">
        {videos.map((v) => (
          <VideoCard key={v.publicId} video={v} />
        ))}
      </div>
    </section>
  );
}
