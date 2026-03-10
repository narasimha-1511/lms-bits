import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const isInstructor = user?.role === 'instructor';

  return (
    <>
      <div className={`sidebar-overlay${open ? ' visible' : ''}`} onClick={onClose} />
      <aside className={`sidebar${open ? ' open' : ''}`}>
        <NavLink to="/" className="sidebar-logo" onClick={onClose}>
          <span className="sidebar-logo-icon">S</span>
          SkillNest
        </NavLink>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Menu</span>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <span className="sidebar-icon">&#9750;</span>
            Home
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <span className="sidebar-icon">&#9733;</span>
            Courses
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to="/my-courses"
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              onClick={onClose}
            >
              <span className="sidebar-icon">&#9830;</span>
              My Learning
            </NavLink>
          )}
          {isInstructor && (
            <NavLink
              to="/courses/new"
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              onClick={onClose}
            >
              <span className="sidebar-icon">+</span>
              Create Course
            </NavLink>
          )}
          {isAuthenticated && (
            <NavLink
              to="/bookmarks"
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              onClick={onClose}
            >
              <span className="sidebar-icon">&#9873;</span>
              Bookmarks
            </NavLink>
          )}

          {!isAuthenticated && (
            <>
              <span className="sidebar-section-label">Account</span>
              <NavLink
                to="/login"
                className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
                onClick={onClose}
              >
                <span className="sidebar-icon">&#8594;</span>
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
                onClick={onClose}
              >
                <span className="sidebar-icon">&#9998;</span>
                Sign Up
              </NavLink>
            </>
          )}
        </nav>

        {isAuthenticated && user && (
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              {(user.name || user.email).charAt(0).toUpperCase()}
            </div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user.name || user.email}</div>
              <div className="sidebar-user-role">{user.role}</div>
            </div>
            <button className="sidebar-logout-btn" onClick={logout} title="Logout">
              &#x2715;
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
