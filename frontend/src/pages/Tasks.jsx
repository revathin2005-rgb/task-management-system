import { useMemo, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import SearchFilterControls from '../components/SearchFilterControls';
import TaskTable from '../components/TaskTable';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmationModal from '../components/ConfirmationModal';
import { useTasks } from '../hooks/useTasks';
import { taskService } from '../services/taskService';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/taskUtils';

export default function Tasks() {
  const [filters, setFilters] = useState({ search: '', status: '', priority: '', sort: '' });
  const [deleteTask, setDeleteTask] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { addToast } = useToast();
  const query = useMemo(() => Object.fromEntries(Object.entries(filters).filter(([, value]) => value)), [filters]);
  const { tasks, loading, error, reload } = useTasks(query);

  function updateFilter(update) {
    setFilters((current) => ({ ...current, ...update }));
  }

  async function confirmDelete() {
    setDeleting(true);
    try {
      await taskService.remove(deleteTask._id);
      setDeleteTask(null);
      addToast('Task deleted successfully.');
      reload();
    } catch (err) {
      addToast(getErrorMessage(err), 'error');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div><p>Task workspace</p><h2>All tasks</h2></div>
        <Link className="button button-primary" to="/tasks/new"><Plus size={18} />Create task</Link>
      </section>
      <section className="panel">
        <SearchFilterControls filters={filters} onChange={updateFilter} />
        {loading ? <LoadingSpinner label="Loading tasks..." /> : error ? (
          <div className="error-banner">{error}<button onClick={reload}><RotateCcw size={15} />Try again</button></div>
        ) : tasks.length ? (
          <>
            <div className="table-caption"><strong>{tasks.length} task{tasks.length === 1 ? '' : 's'}</strong><span>Results from your current filters</span></div>
            <TaskTable tasks={tasks} onDelete={setDeleteTask} />
          </>
        ) : (
          <EmptyState
            title={filters.search || filters.status || filters.priority ? 'No matching tasks' : 'No tasks yet'}
            message={filters.search || filters.status || filters.priority ? 'Try adjusting your search or filters.' : 'Create your first task to begin.'}
            action={!filters.search && !filters.status && !filters.priority ? <Link className="button button-primary" to="/tasks/new">Create task</Link> : null}
          />
        )}
      </section>
      <ConfirmationModal task={deleteTask} onConfirm={confirmDelete} onCancel={() => setDeleteTask(null)} deleting={deleting} />
    </div>
  );
}
