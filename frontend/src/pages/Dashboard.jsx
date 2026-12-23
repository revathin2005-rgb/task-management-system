import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, CircleDotDashed, ClipboardList, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import DashboardCard from '../components/DashboardCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import TaskTable from '../components/TaskTable';
import ConfirmationModal from '../components/ConfirmationModal';
import { taskService } from '../services/taskService';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/taskUtils';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteTask, setDeleteTask] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { addToast } = useToast();

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [statsResponse, tasksResponse] = await Promise.all([
        taskService.getStats(),
        taskService.getAll({ sort: 'createdAt' })
      ]);
      setStats(statsResponse.data.data);
      setTasks(tasksResponse.data.data || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const chart = useMemo(() => {
    const total = stats?.totalTasks || 0;
    const pending = stats?.pendingTasks || 0;
    const progress = stats?.inProgressTasks || 0;
    const completed = stats?.completedTasks || 0;
    return {
      total,
      pendingPercent: total ? (pending / total) * 100 : 0,
      progressPercent: total ? (progress / total) * 100 : 0,
      completedPercent: total ? (completed / total) * 100 : 0
    };
  }, [stats]);

  async function confirmDelete() {
    setDeleting(true);
    try {
      await taskService.remove(deleteTask._id);
      setDeleteTask(null);
      addToast('Task deleted successfully.');
      load();
    } catch (err) {
      addToast(getErrorMessage(err), 'error');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <LoadingSpinner label="Loading dashboard..." />;
  if (error) return <div className="error-banner">{error}<button onClick={load}>Try again</button></div>;

  return (
    <div className="page-stack">
      <section className="page-heading">
        <div><p>Welcome back</p><h2>Here’s your task overview</h2></div>
        <Link className="button button-primary" to="/tasks/new">Create task</Link>
      </section>

      <section className="dashboard-grid">
        <DashboardCard title="Total tasks" value={stats.totalTasks} icon={ClipboardList} tone="blue" detail={`${stats.overdueTasks} overdue`} />
        <DashboardCard title="Pending" value={stats.pendingTasks} icon={CircleDotDashed} tone="amber" detail="Awaiting action" />
        <DashboardCard title="In progress" value={stats.inProgressTasks} icon={Flame} tone="purple" detail="Currently active" />
        <DashboardCard title="Completed" value={stats.completedTasks} icon={CheckCircle2} tone="green" detail="Finished tasks" />
        <DashboardCard title="High priority" value={stats.highPriorityTasks} icon={AlertCircle} tone="red" detail="Needs attention" />
      </section>

      <section className="dashboard-content">
        <article className="panel chart-panel">
          <div className="panel-heading"><div><h3>Task distribution</h3><p>Status breakdown across all tasks</p></div></div>
          <div className="chart-layout">
            <div className="donut" style={{ '--pending': `${chart.pendingPercent}%`, '--progress': `${chart.pendingPercent + chart.progressPercent}%` }}>
              <div><strong>{chart.total}</strong><span>Total tasks</span></div>
            </div>
            <div className="chart-legend">
              <span><i className="legend-pending" />Pending <strong>{stats.pendingTasks}</strong></span>
              <span><i className="legend-progress" />In progress <strong>{stats.inProgressTasks}</strong></span>
              <span><i className="legend-completed" />Completed <strong>{stats.completedTasks}</strong></span>
            </div>
          </div>
        </article>
        <article className="panel summary-panel">
          <div className="panel-heading"><div><h3>Completion rate</h3><p>Overall productivity</p></div></div>
          <strong className="completion-number">{chart.total ? Math.round((stats.completedTasks / chart.total) * 100) : 0}%</strong>
          <div className="progress-track"><span style={{ width: `${chart.total ? (stats.completedTasks / chart.total) * 100 : 0}%` }} /></div>
          <p>{stats.completedTasks} of {chart.total} tasks completed</p>
        </article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div><h3>Recent tasks</h3><p>Your latest created tasks</p></div>
          <Link to="/tasks">View all <ArrowRight size={16} /></Link>
        </div>
        {tasks.length ? <TaskTable tasks={tasks.slice(0, 5)} onDelete={setDeleteTask} /> : <EmptyState title="No tasks yet" message="Create your first task to get started." action={<Link className="button button-primary" to="/tasks/new">Create task</Link>} />}
      </section>
      <ConfirmationModal task={deleteTask} onConfirm={confirmDelete} onCancel={() => setDeleteTask(null)} deleting={deleting} />
    </div>
  );
}
