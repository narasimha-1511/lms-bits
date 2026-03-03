import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const { user, loading, logout, isAuthenticated } = useAuth();
  const isInstructor = user?.role === 'instructor';

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo-link">
          <span className="logo-icon" aria-hidden>◉</span>
          LMS Bits
        </Link>
        <nav className="nav-main">
          <Link to="/">Home</Link>
          <Link to="/courses">Browse Courses</Link>
          <Link to="/my-courses">My Courses</Link>
          {isInstructor && <Link to="/courses/new">Create Course</Link>}
          <div className="nav-auth">
            {loading ? (
              <span className="nav-loading">…</span>
            ) : isAuthenticated && user ? (
              <>
                <span className="nav-user">
                  {user.name || user.email}
                  <span className="nav-role">({user.role})</span>
                </span>
                <button type="button" className="btn btn-ghost btn-logout" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">Login</Link>
                <Link to="/register" className="btn btn-primary">Sign up</Link>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
