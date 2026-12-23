import { Menu, Search } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ onMenu }) {
  const location = useLocation();
  const navigate = useNavigate();
  const title = location.pathname === '/dashboard'
    ? 'Dashboard'
    : location.pathname === '/tasks/new'
      ? 'Create Task'
      : location.pathname.includes('/edit')
        ? 'Edit Task'
        : location.pathname.startsWith('/tasks/')
          ? 'Task Details'
          : 'Tasks';

  return (
    <header className="navbar">
      <div className="navbar-title">
        <button className="menu-button" onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
        <div>
          <span className="eyebrow">Task Management</span>
          <h1>{title}</h1>
        </div>
      </div>
      <button className="nav-search" onClick={() => navigate('/tasks')} aria-label="Search tasks">
        <Search size={18} />
        <span>Search tasks</span>
        <kbd>⌘ K</kbd>
      </button>
    </header>
  );
}
