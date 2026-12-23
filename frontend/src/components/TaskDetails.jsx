import { CalendarDays, Clock3, Flag, Info } from 'lucide-react';
import { formatDate, formatDateTime, isOverdue } from '../utils/taskUtils';

export default function TaskDetails({ task }) {
  return (
    <article className="details-card">
      <div className="details-heading">
        <div>
          <span className={`badge status-${task.status.toLowerCase().replaceAll(' ', '-')}`}>{task.status}</span>
          <h2>{task.title}</h2>
        </div>
        <span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority} priority</span>
      </div>
      <div className="details-description">
        <Info size={19} />
        <div>
          <h3>Description</h3>
          <p>{task.description || 'No description was added for this task.'}</p>
        </div>
      </div>
      <div className="details-grid">
        <div><CalendarDays size={19} /><span>Due date</span><strong className={isOverdue(task) ? 'overdue-text' : ''}>{formatDate(task.dueDate)}</strong></div>
        <div><Flag size={19} /><span>Priority</span><strong>{task.priority}</strong></div>
        <div><Clock3 size={19} /><span>Created</span><strong>{formatDateTime(task.createdAt)}</strong></div>
        <div><Clock3 size={19} /><span>Last updated</span><strong>{formatDateTime(task.updatedAt)}</strong></div>
      </div>
    </article>
  );
}
