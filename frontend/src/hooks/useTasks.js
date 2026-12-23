import { useCallback, useEffect, useRef, useState } from 'react';
import { taskService } from '../services/taskService';
import { getErrorMessage } from '../utils/taskUtils';

export function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const current = ++requestId.current;
    setLoading(true);
    setError('');
    try {
      const response = await taskService.getAll(filters);
      if (current === requestId.current) setTasks(response.data.data || []);
    } catch (err) {
      if (current === requestId.current) setError(getErrorMessage(err));
    } finally {
      if (current === requestId.current) setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  return { tasks, loading, error, reload: load };
}
