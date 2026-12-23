import { useEffect, useState } from 'react';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import TaskDetailsCard from '../components/TaskDetails';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmationModal from '../components/ConfirmationModal';
import { taskService } from '../services/taskService';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/taskUtils';

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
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

  async function confirmDelete() {
    setDeleting(true);
    try {
      await taskService.remove(id);
      addToast('Task deleted successfully.');
      navigate('/tasks');
    } catch (err) {
      addToast(getErrorMessage(err), 'error');
      setDeleting(false);
    }
  }

  if (loading) return <LoadingSpinner label="Loading task..." />;
  if (error) return <div className="error-banner">{error}<Link to="/tasks">Back to tasks</Link></div>;

  return (
    <div className="page-stack narrow-page">
      <Link className="back-link" to="/tasks"><ArrowLeft size={17} />Back to tasks</Link>
      <div className="detail-actions">
        <Link className="button button-secondary" to={`/tasks/${id}/edit`}><Pencil size={17} />Edit task</Link>
        <button className="button button-danger-outline" onClick={() => setDeleteOpen(true)}><Trash2 size={17} />Delete</button>
      </div>
      <TaskDetailsCard task={task} />
      <ConfirmationModal task={deleteOpen ? task : null} onConfirm={confirmDelete} onCancel={() => setDeleteOpen(false)} deleting={deleting} />
    </div>
  );
}
