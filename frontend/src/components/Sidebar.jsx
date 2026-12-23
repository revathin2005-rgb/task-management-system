import { NavLink } from 'react-router-dom';
import { CheckSquare2, LayoutDashboard, ListTodo, Plus, X } from 'lucide-react';

export default function Sidebar({ open, onClose }) {
  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/tasks', label: 'All Tasks', icon: ListTodo },
    { to: '/tasks/new', label: 'Create Task', icon: Plus }
  ];

  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand">
        <span className="brand-mark"><CheckSquare2 size={23} /></span>
        <span>TaskFlow</span>
        <button className="sidebar-close" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
      </div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        <p className="nav-label">Workspace</p>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={onClose}>
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-status-dot" />
        <div>
          <strong>System online</strong>
          <span>Connected to API</span>
        </div>
      </div>
    </aside>
  );
}
