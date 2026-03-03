import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listCourses } from '../api/client';
import type { Course } from '../api/client';

export function BrowseCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listCourses()
      .then(setCourses)
      .catch((e) => setError(e.message || 'Failed to load courses'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-message">Loading courses…</div>;
  if (error) return <div className="page-message error">{error}</div>;
  if (courses.length === 0) {
    return (
      <section className="courses-page">
        <h2>Browse Courses</h2>
        <div className="page-message">No courses yet. Instructors can create courses from My Courses.</div>
      </section>
    );
  }

  return (
    <section className="courses-page">
      <h2>Browse Courses</h2>
      <p className="courses-subtitle">Enroll in a course to access its content.</p>
      <div className="course-grid">
        {courses.map((c) => (
          <Link key={c.id} to={`/courses/${c.id}`} className="course-card">
            <div className="course-card-body">
              <h3 className="course-card-title">{c.title}</h3>
              <p className="course-card-desc">{c.description || 'No description.'}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
