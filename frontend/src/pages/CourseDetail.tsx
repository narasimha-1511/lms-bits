import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourse, enrollInCourse, uploadCourseVideo } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { Course, CourseVideo } from '../api/client';

export function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [data, setData] = useState<{ course: Course; videos: CourseVideo[]; enrolled: boolean } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [enrolling, setEnrolling] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const isInstructor = user?.role === 'instructor';
  const isOwner = data?.course && user?.id === data.course.instructorId;

  useEffect(() => {
    if (!id) return;
    getCourse(id)
      .then(setData)
      .catch((e) => setError(e.message || 'Failed to load course'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleEnroll = async () => {
    if (!id || !user) return;
    setEnrolling(true);
    try {
      await enrollInCourse(id);
      setData((d) => (d ? { ...d, enrolled: true } : null));
    } catch {
      setError('Enrollment failed');
    } finally {
      setEnrolling(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !uploadFile) return;
    setUploading(true);
    try {
      await uploadCourseVideo(id, uploadFile, uploadTitle || undefined);
      const fresh = await getCourse(id);
      setData(fresh);
      setUploadTitle('');
      setUploadFile(null);
    } catch {
      setError('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="page-message">Loading…</div>;
  if (error && !data) return <div className="page-message error">{error}</div>;
  if (!data) return <div className="page-message">Course not found.</div>;

  const { course, videos, enrolled } = data;

  return (
    <section className="course-detail-page">
      <Link to={isOwner ? '/my-courses' : '/courses'} className="back-link">← Back</Link>
      <div className="course-detail-header">
        <h2>{course.title}</h2>
        <p className="course-detail-desc">{course.description || 'No description.'}</p>
        {user && !isOwner && !enrolled && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleEnroll}
            disabled={enrolling}
          >
            {enrolling ? 'Enrolling…' : 'Enroll in this course'}
          </button>
        )}
        {enrolled && !isOwner && <span className="badge enrolled">Enrolled</span>}
      </div>

      <h3 className="content-heading">Course content</h3>
      {videos.length === 0 && !isOwner && (
        <p className="page-message">No videos in this course yet.</p>
      )}
      {videos.length === 0 && isOwner && (
        <p className="page-message">No videos yet. Add one below.</p>
      )}
      {videos.length > 0 && (
        <ul className="video-list">
          {videos.map((v) => (
            <li key={v.id}>
              <Link to={`/courses/${course.id}/play/${encodeURIComponent(v.publicId)}`} className="video-list-item">
                <span className="video-list-title">{v.title}</span>
                <span className="video-list-duration">{formatDuration(v.duration)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {isOwner && (
        <div className="add-video-section">
          <h4>Add video to course</h4>
          <form onSubmit={handleUpload} className="upload-form">
            <div className="form-group">
              <label htmlFor="course-video-title">Title (optional)</label>
              <input
                id="course-video-title"
                type="text"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                placeholder="Video title"
              />
            </div>
            <div className="form-group">
              <label htmlFor="course-video-file">Video file</label>
              <input
                id="course-video-file"
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                onChange={(e) => setUploadFile(e.target.files?.[0] ?? null)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={uploading}>
              {uploading ? 'Uploading…' : 'Add video'}
            </button>
          </form>
        </div>
      )}
    </section>
  );
}

function formatDuration(seconds?: number) {
  if (seconds == null) return '--:--';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
