import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourse, enrollInCourse, uploadCourseVideo, getQuiz } from '../api/client';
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
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [videosWithQuiz, setVideosWithQuiz] = useState<Set<string>>(new Set());

  const isOwner = data?.course && user?.id === data.course.instructorId;

  useEffect(() => {
    if (!id) return;
    getCourse(id)
      .then((d) => {
        setData(d);
        // Check which videos have quizzes
        d.videos.forEach((v) => {
          getQuiz(v.publicId)
            .then(() => setVideosWithQuiz((s) => new Set(s).add(v.publicId)))
            .catch(() => {});
        });
      })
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
    setUploadError(null);
    try {
      await uploadCourseVideo(id, uploadFile, uploadTitle || undefined);
      const fresh = await getCourse(id);
      setData(fresh);
      setUploadTitle('');
      setUploadFile(null);
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { error?: string; details?: string } } }).response?.data?.details ||
            (err as { response?: { data?: { error?: string } } }).response?.data?.error
          : 'Upload failed';
      setUploadError(msg || 'Upload failed. Check Cloudinary credentials.');
    } finally {
      setUploading(false);
    }
  };

  const cancelUpload = () => {
    setUploading(false);
    setUploadError(null);
  };

  if (loading) return <div className="page-message"><span className="spinner" /> Loading...</div>;
  if (error && !data) return <div className="page-message error">{error}</div>;
  if (!data) return <div className="page-message">Course not found.</div>;

  const { course, videos, enrolled } = data;

  return (
    <section className="course-detail-page">
      <Link to={isOwner ? '/my-courses' : '/courses'} className="back-link">&larr; Back</Link>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.08)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.75rem 1rem',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <span style={{ color: 'var(--error)', fontSize: '0.875rem' }}>{error}</span>
          <button
            className="btn btn-sm"
            onClick={() => setError(null)}
            style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--error)' }}
          >
            Dismiss
          </button>
        </div>
      )}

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
            {enrolling ? 'Enrolling...' : 'Enroll in this course'}
          </button>
        )}
        {enrolled && !isOwner && <span className="badge enrolled">Enrolled</span>}
      </div>

      <h3 className="content-heading">Course Content</h3>
      {videos.length === 0 && (
        <p className="page-message">
          {isOwner ? 'No videos yet. Add one below.' : 'No videos in this course yet.'}
        </p>
      )}
      {videos.length > 0 && (
        <ul className="video-list">
          {videos.map((v) => (
            <li key={v.id}>
              <Link to={`/courses/${course.id}/play/${encodeURIComponent(v.publicId)}`} className="video-list-item">
                <span className="video-list-title">{v.title}</span>
                {videosWithQuiz.has(v.publicId) && (
                  <span className="video-list-quiz-badge">Quiz</span>
                )}
                <span className="video-list-duration">{formatDuration(v.duration)}</span>
              </Link>
              {isOwner && (
                <Link
                  to={`/courses/${course.id}/videos/${encodeURIComponent(v.publicId)}/quiz-editor`}
                  className="btn btn-outline btn-sm"
                  style={{ marginLeft: '0.5rem' }}
                >
                  Edit Quiz
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}

      {isOwner && (
        <div className="add-video-section">
          <h4>Add video to course</h4>
          {uploadError && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem 1rem',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}>
              <span style={{ color: 'var(--error)', fontSize: '0.875rem' }}>{uploadError}</span>
              <button
                className="btn btn-sm"
                onClick={() => setUploadError(null)}
                style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--error)', flexShrink: 0 }}
              >
                Dismiss
              </button>
            </div>
          )}
          <form onSubmit={handleUpload}>
            <div className="form-group">
              <label htmlFor="course-video-title">Title (optional)</label>
              <input
                id="course-video-title"
                type="text"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                placeholder="Video title"
                disabled={uploading}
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
                disabled={uploading}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="submit" className="btn btn-primary" disabled={uploading}>
                {uploading ? (<><span className="spinner" /> Uploading...</>) : 'Add Video'}
              </button>
              {uploading && (
                <button type="button" className="btn btn-danger" onClick={cancelUpload}>
                  Cancel
                </button>
              )}
            </div>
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
