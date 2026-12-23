import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { PRIORITY_OPTIONS, STATUS_OPTIONS, toDateInput } from '../utils/taskUtils';

const INITIAL = { title: '', description: '', status: 'Pending', priority: 'Medium', dueDate: '' };

export default function TaskForm({ initialTask, onSubmit, submitting, submitLabel = 'Create task' }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || '',
        description: initialTask.description || '',
        status: initialTask.status || 'Pending',
        priority: initialTask.priority || 'Medium',
        dueDate: toDateInput(initialTask.dueDate)
      });
    }
  }, [initialTask]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.title.trim()) next.title = 'Task title is required.';
    if (form.title.trim().length > 120) next.title = 'Title must be 120 characters or fewer.';
    if (form.description.length > 2000) next.description = 'Description must be 2,000 characters or fewer.';
    if (form.dueDate && Number.isNaN(new Date(`${form.dueDate}T00:00:00`).getTime())) next.dueDate = 'Enter a valid due date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate || null
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field full">
        <label htmlFor="title">Task title <span>*</span></label>
        <input id="title" value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g. Prepare project proposal" maxLength={121} />
        {errors.title && <small className="field-error">{errors.title}</small>}
      </div>
      <div className="form-field full">
        <label htmlFor="description">Description</label>
        <textarea id="description" value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Add context, goals, or notes..." rows={5} maxLength={2001} />
        <div className="field-meta">
          {errors.description && <small className="field-error">{errors.description}</small>}
          <small>{form.description.length}/2000</small>
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="status">Status</label>
        <select id="status" value={form.status} onChange={(e) => update('status', e.target.value)}>
          {STATUS_OPTIONS.map((status) => <option key={status}>{status}</option>)}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="priority">Priority</label>
        <select id="priority" value={form.priority} onChange={(e) => update('priority', e.target.value)}>
          {PRIORITY_OPTIONS.map((priority) => <option key={priority}>{priority}</option>)}
        </select>
      </div>
      <div className="form-field full">
        <label htmlFor="dueDate">Due date</label>
        <input id="dueDate" type="date" value={form.dueDate} onChange={(e) => update('dueDate', e.target.value)} />
        {errors.dueDate && <small className="field-error">{errors.dueDate}</small>}
      </div>
      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={submitting}>
          <Save size={18} /> {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
