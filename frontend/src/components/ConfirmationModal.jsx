import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmationModal({ task, onConfirm, onCancel, deleting }) {
  if (!task) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <button className="modal-close" onClick={onCancel} aria-label="Close"><X size={19} /></button>
        <span className="modal-icon"><AlertTriangle size={25} /></span>
        <h2 id="delete-title">Delete task?</h2>
        <p>This will permanently delete <strong>{task.title}</strong>. This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="button button-secondary" onClick={onCancel}>Cancel</button>
          <button className="button button-danger" onClick={onConfirm} disabled={deleting}>{deleting ? 'Deleting...' : 'Delete task'}</button>
        </div>
      </section>
    </div>
  );
}
