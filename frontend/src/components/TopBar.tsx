import { useAuth } from '../context/AuthContext';

interface TopBarProps {
  title: string;
  onToggleSidebar: () => void;
}

export function TopBar({ title, onToggleSidebar }: TopBarProps) {
  const { user } = useAuth();

  return (
    <header className="topbar">
      <button className="sidebar-toggle" onClick={onToggleSidebar}>
        &#9776;
      </button>
      <h1 className="topbar-title">{title}</h1>
      <div className="topbar-right">
        {user && (
          <div className="topbar-avatar">
            {(user.name || user.email).charAt(0).toUpperCase()}
          </div>
        )}
      </div>
    </header>
  );
}
