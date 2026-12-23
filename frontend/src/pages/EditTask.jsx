import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { taskService } from '../services/taskService';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/taskUtils';

export default function EditTask() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    let active = true;
    taskService.getById(id)
      .then((response) => active && setTask(response.data.data))
      .catch((err) => active && setError(getErrorMessage(err)))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id]);

  async function handleSubmit(payload) {
    setSubmitting(true);
    try {
      await taskService.update(id, payload);
      addToast('Task updated successfully.');
      navigate(`/tasks/${id}`);
    } catch (err) {
      addToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <LoadingSpinner label="Loading task..." />;
  if (error) return <div className="error-banner">{error}<Link to="/tasks">Back to tasks</Link></div>;

  return (
    <div className="page-stack narrow-page">
      <Link className="back-link" to={`/tasks/${id}`}><ArrowLeft size={17} />Back to task</Link>
      <section className="panel form-panel">
        <div className="panel-heading"><div><h2>Edit task</h2><p>Update task details and save your changes.</p></div></div>
        <TaskForm initialTask={task} onSubmit={handleSubmit} submitting={submitting} submitLabel="Save changes" />
      </section>
    </div>
  );
}
