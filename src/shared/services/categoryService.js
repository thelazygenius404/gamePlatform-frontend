import api from './api';

const categoryService = {
  getAll: () => api.get('/admin/categories').then(r => r.data),
  create: (data) => api.post('/admin/categories', data).then(r => r.data),
  update: (id, data) => api.put(`/admin/categories/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/admin/categories/${id}`).then(r => r.data),
};

export default categoryService;