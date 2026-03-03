import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCourse } from '../api/client';
import type { CourseVideo } from '../api/client';

export function CourseVideoPlayer() {
  const { courseId, publicId } = useParams<{ courseId: string; publicId: string }>();
  const [video, setVideo] = useState<CourseVideo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!courseId || !publicId) return;
    const decoded = decodeURIComponent(publicId);
    getCourse(courseId)
      .then((data) => {
        const v = data.videos.find((x) => x.publicId === decoded);
        setVideo(v ?? null);
      })
      .finally(() => setLoading(false));
  }, [courseId, publicId]);

  if (loading) return <div className="page-message">Loading…</div>;
  if (!video) return <div className="page-message error">Video not found.</div>;

  return (
    <section className="player-page">
      <Link to={`/courses/${courseId}`} className="back-link">← Back to course</Link>
      <div className="player-wrapper">
        <video src={video.url} controls className="video-player">
          Your browser does not support the video tag.
        </video>
        <h3 className="player-title">{video.title}</h3>
      </div>
    </section>
  );
}
