import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listCourses, getMyEnrollments } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { Course } from '../api/client';

const PASTEL_COLORS = ['card-mint', 'card-purple', 'card-yellow', 'card-blue', 'card-pink', 'card-orange'];

export function MyCourses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isInstructor = user?.role === 'instructor';

  useEffect(() => {
    if (!user) return;
    const fetch = isInstructor
      ? () => listCourses(user.id)
      : () => getMyEnrollments();
    fetch()
      .then(setCourses)
      .catch((e) => setError(e.message || 'Failed to load courses'))
      .finally(() => setLoading(false));
  }, [user?.id, isInstructor]);

  if (!user) return <div className="page-message">Please log in.</div>;
  if (loading) return <div className="page-message"><span className="spinner" /> Loading...</div>;
  if (error) return <div className="page-message error">{error}</div>;

  return (
    <section className="courses-page">
      <h2>{isInstructor ? 'My Courses (Instructor)' : 'My Learning'}</h2>
      <p className="courses-subtitle">
        {isInstructor
          ? 'Manage your courses and add video content.'
          : 'Your enrolled courses. Open one to view content.'}
      </p>
      {courses.length === 0 ? (
        <div className="page-message">
          {isInstructor
            ? 'You have no courses yet. Create one to get started.'
            : "You haven't enrolled in any course. Browse courses to enroll."}
        </div>
      ) : (
        <div className="course-grid">
          {courses.map((c, i) => (
            <Link key={c.id} to={`/courses/${c.id}`} className="course-card">
              <div className={`course-card-color ${PASTEL_COLORS[i % PASTEL_COLORS.length]}`} />
              <div className="course-card-body">
                <h3 className="course-card-title">{c.title}</h3>
                <p className="course-card-desc">{c.description || 'No description.'}</p>
                {isInstructor && <span className="course-card-badge">Instructor</span>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
