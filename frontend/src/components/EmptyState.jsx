import { Inbox } from 'lucide-react';

export default function EmptyState({ title = 'No tasks found', message = 'There are no tasks to show.', action }) {
  return (
    <div className="empty-state">
      <span><Inbox size={30} /></span>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}
