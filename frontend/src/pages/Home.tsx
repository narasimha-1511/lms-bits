import { Link } from 'react-router-dom';

export function Home() {
  return (
    <section className="hero">
      <h1>LMS Bits</h1>
      <p>Learning Management System – browse courses, enroll as a student, or create and manage courses as an instructor.</p>
      <div className="hero-actions">
        <Link to="/courses" className="btn btn-primary">
          Browse Courses
        </Link>
        <Link to="/my-courses" className="btn btn-secondary">
          My Courses
        </Link>
      </div>
    </section>
  );
}
