import { Link } from 'react-router-dom';

export function Home() {
  return (
    <section className="hero">
      <h1>LMS Bits</h1>
      <p>Learning Management System – watch courses and manage video content.</p>
      <div className="hero-actions">
        <Link to="/videos" className="btn btn-primary">
          Browse Videos
        </Link>
        <Link to="/upload" className="btn btn-secondary">
          Upload Video
        </Link>
      </div>
    </section>
  );
}
