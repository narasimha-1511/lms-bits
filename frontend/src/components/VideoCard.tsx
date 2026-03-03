import { Link } from 'react-router-dom';
import type { Video } from '../types/video';

interface VideoCardProps {
  video: Video;
}

function formatDuration(seconds?: number) {
  if (seconds == null) return '--:--';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Link to={`/videos/play/${encodeURIComponent(video.publicId)}`} className="video-card">
      <div className="video-card-thumb">
        <span className="duration-badge">{formatDuration(video.duration)}</span>
      </div>
      <div className="video-card-info">
        <h3 className="video-card-title">{video.title || video.publicId.split('/').pop() || 'Untitled'}</h3>
        <p className="video-card-meta">{formatDuration(video.duration)}</p>
      </div>
    </Link>
  );
}
