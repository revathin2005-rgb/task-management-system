import api from './api';

export const taskService = {
  getAll(params = {}) {
    return api.get('/api/tasks', { params });
  },
  getStats() {
    return api.get('/api/tasks/stats');
  },
  getById(id) {
    return api.get(`/api/tasks/${id}`);
  },
  create(payload) {
    return api.post('/api/tasks', payload);
  },
  update(id, payload) {
    return api.patch(`/api/tasks/${id}`, payload);
  },
  remove(id) {
    return api.delete(`/api/tasks/${id}`);
  }
};
