import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listCourses, getMyEnrollments } from '../api/client';
import type { Course } from '../api/client';

const PASTEL_COLORS = ['card-mint', 'card-purple', 'card-yellow', 'card-blue', 'card-pink', 'card-orange'];

export function Home() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <LandingPage />;
  return <Dashboard user={user!} />;
}

function LandingPage() {
  return (
    <section className="hero">
      <h1>
        Learn Smarter with <span className="hero-brand">SkillNest</span>
      </h1>
      <p>
        A modern learning platform with interactive quizzes, timestamped notes, and smart bookmarks.
        Built for students and instructors who mean business.
      </p>
      <div className="hero-actions">
        <Link to="/register" className="btn btn-primary">
          Get Started Free
        </Link>
        <Link to="/courses" className="btn btn-secondary">
          Browse Courses
        </Link>
      </div>

      <div className="hero-features">
        <div className="hero-feature card-mint" style={{ borderRadius: 'var(--radius)' }}>
          <div className="hero-feature-icon">&#9881;</div>
          <h3>Timed Quizzes</h3>
          <p>Interactive quizzes pop up during videos to test your understanding in real-time.</p>
        </div>
        <div className="hero-feature card-purple" style={{ borderRadius: 'var(--radius)' }}>
          <div className="hero-feature-icon">&#9998;</div>
          <h3>Smart Notes</h3>
          <p>Take timestamped notes while watching. Click to jump back to any moment.</p>
        </div>
        <div className="hero-feature card-yellow" style={{ borderRadius: 'var(--radius)' }}>
          <div className="hero-feature-icon">&#9873;</div>
          <h3>Bookmarks</h3>
          <p>Save and label key moments in any lecture for quick revision later.</p>
        </div>
      </div>
    </section>
  );
}

function Dashboard({ user }: { user: { name: string; email: string; role: string; id: string } }) {
  const isInstructor = user.role === 'instructor';
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = isInstructor
      ? () => listCourses(user.id)
      : () => getMyEnrollments();
    fetch()
      .then(setCourses)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user.id, isInstructor]);

  return (
    <section className="dashboard">
      <div className="dashboard-greeting">
        <h2>Welcome back, {user.name || user.email}!</h2>
        <p>{isInstructor ? 'Manage your courses and content.' : 'Continue where you left off.'}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card card-mint card-body">
          <p className="stat-value">{loading ? '...' : courses.length}</p>
          <p className="stat-label">{isInstructor ? 'Courses Created' : 'Enrolled Courses'}</p>
        </div>
        <div className="stat-card card-purple card-body">
          <p className="stat-value">{user.role}</p>
          <p className="stat-label">Account Type</p>
        </div>
      </div>

      {!loading && courses.length > 0 && (
        <div className="continue-section">
          <h3>Your Courses</h3>
          <div className="course-grid">
            {courses.slice(0, 4).map((c, i) => (
              <Link key={c.id} to={`/courses/${c.id}`} className="course-card">
                <div className={`course-card-color ${PASTEL_COLORS[i % PASTEL_COLORS.length]}`} />
                <div className="course-card-body">
                  <h3 className="course-card-title">{c.title}</h3>
                  <p className="course-card-desc">{c.description || 'No description.'}</p>
                </div>
              </Link>
            ))}
          </div>
          {courses.length > 4 && (
            <Link to="/my-courses" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
              View All
            </Link>
          )}
        </div>
      )}

      {!loading && courses.length === 0 && (
        <div className="page-message">
          {isInstructor
            ? 'No courses yet. Create your first course!'
            : 'No enrolled courses yet. Browse courses to get started.'}
        </div>
      )}
    </section>
  );
}
