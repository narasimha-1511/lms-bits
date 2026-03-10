import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

const pageTitles: Record<string, string> = {
  '/': 'Home',
  '/courses': 'Browse Courses',
  '/courses/new': 'Create Course',
  '/my-courses': 'My Learning',
  '/login': 'Login',
  '/register': 'Sign Up',
  '/bookmarks': 'Bookmarks',
};

function getPageTitle(pathname: string): string {
  if (pageTitles[pathname]) return pageTitles[pathname];
  if (pathname.includes('/play/')) return 'Video Player';
  if (pathname.includes('/quiz-editor')) return 'Quiz Editor';
  if (pathname.startsWith('/courses/')) return 'Course Detail';
  return 'SkillNest';
}

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="page-message">
        <span className="spinner" /> Loading...
      </div>
    );
  }

  return (
    <div className="layout">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-wrapper">
        <TopBar
          title={getPageTitle(location.pathname)}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
        />
        <main className="main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
