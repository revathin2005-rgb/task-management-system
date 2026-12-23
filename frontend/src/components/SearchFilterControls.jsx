import { Search, SlidersHorizontal } from 'lucide-react';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../utils/taskUtils';

export default function SearchFilterControls({ filters, onChange }) {
  return (
    <div className="filter-bar">
      <label className="search-field">
        <Search size={18} />
        <input
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Search task titles..."
          aria-label="Search tasks"
        />
      </label>
      <div className="filter-selects">
        <SlidersHorizontal size={18} />
        <select value={filters.status} onChange={(event) => onChange({ status: event.target.value })} aria-label="Filter by status">
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((status) => <option key={status}>{status}</option>)}
        </select>
        <select value={filters.priority} onChange={(event) => onChange({ priority: event.target.value })} aria-label="Filter by priority">
          <option value="">All priorities</option>
          {PRIORITY_OPTIONS.map((priority) => <option key={priority}>{priority}</option>)}
        </select>
        <select value={filters.sort} onChange={(event) => onChange({ sort: event.target.value })} aria-label="Sort tasks">
          <option value="">Newest first</option>
          <option value="createdAt">Creation date</option>
          <option value="dueDate">Due date</option>
        </select>
      </div>
    </div>
  );
}
