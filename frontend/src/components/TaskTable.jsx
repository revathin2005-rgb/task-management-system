import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate, isOverdue } from '../utils/taskUtils';

export default function TaskTable({ tasks, onDelete }) {
  return (
    <div className="table-scroll">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Due date</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id}>
              <td>
                <Link className="task-title-link" to={`/tasks/${task._id}`}>
                  <strong>{task.title}</strong>
                  <span>{task.description || 'No description'}</span>
                </Link>
              </td>
              <td><span className={`badge status-${task.status.toLowerCase().replaceAll(' ', '-')}`}>{task.status}</span></td>
              <td><span className={`badge priority-${task.priority.toLowerCase()}`}>{task.priority}</span></td>
              <td>
                <span className={isOverdue(task) ? 'overdue-text' : ''}>{formatDate(task.dueDate)}</span>
                {isOverdue(task) && <small>Overdue</small>}
              </td>
              <td>
                <div className="row-actions">
                  <Link to={`/tasks/${task._id}`} aria-label={`View ${task.title}`}><Eye size={17} /></Link>
                  <Link to={`/tasks/${task._id}/edit`} aria-label={`Edit ${task.title}`}><Pencil size={16} /></Link>
                  <button onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`}><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
