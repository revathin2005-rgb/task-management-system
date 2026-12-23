import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { taskService } from '../services/taskService';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/taskUtils';
import { useState } from 'react';

export default function CreateTask() {
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  async function handleSubmit(payload) {
    setSubmitting(true);
    try {
      const response = await taskService.create(payload);
      addToast('Task created successfully.');
      navigate(`/tasks/${response.data.data._id}`);
    } catch (err) {
      addToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-stack narrow-page">
      <Link className="back-link" to="/tasks"><ArrowLeft size={17} />Back to tasks</Link>
      <section className="panel form-panel">
        <div className="panel-heading"><div><h2>Create a new task</h2><p>Add the details and track it from your workspace.</p></div></div>
        <TaskForm onSubmit={handleSubmit} submitting={submitting} />
      </section>
    </div>
  );
}
