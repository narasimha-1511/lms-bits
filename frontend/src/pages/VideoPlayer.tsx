import { useParams, Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { listVideos } from '../api/client';
import type { Video } from '../types/video';

export function VideoPlayer() {
  const { publicId } = useParams<{ publicId: string }>();
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!publicId) {
      setLoading(false);
      return;
    }
    const decoded = decodeURIComponent(publicId);
    listVideos()
      .then((list) => {
        const found = list.find((v) => v.publicId === decoded);
        if (found) setVideo(found);
        else setError('Video not found');
      })
      .catch((err) => setError(err.message || 'Failed to load video'))
      .finally(() => setLoading(false));
  }, [publicId]);

  if (loading) return <div className="page-message">Loading…</div>;
  if (error || !video) return <div className="page-message error">{error || 'Video not found'}</div>;

  return (
    <section className="player-page">
      <Link to="/videos" className="back-link">← Back to Videos</Link>
      <div className="player-wrapper">
        <video
          ref={videoRef}
          src={video.url}
          controls
          className="video-player"
          poster=""
        >
          Your browser does not support the video tag.
        </video>
        <h3 className="player-title">{video.title || video.publicId.split('/').pop() || 'Untitled'}</h3>
      </div>
    </section>
  );
}
