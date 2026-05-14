import api from './api';

const ADMIN_BASE = '/admin';

// Utilisateurs
export const getUsers = () => api.get(`${ADMIN_BASE}/users`);
export const getUserById = (id) => api.get(`${ADMIN_BASE}/users/${id}`);
export const activateUser = (id) => api.patch(`${ADMIN_BASE}/users/${id}/activate`);
export const suspendUser = (id, reason) =>
  api.patch(`${ADMIN_BASE}/users/${id}/suspend`, { reason });
export const unlockUser = (id) => api.patch(`${ADMIN_BASE}/users/${id}/unlock`);
export const changeUserRole = (id, role) =>
  api.patch(`${ADMIN_BASE}/users/${id}/role`, { role });
export const deleteUser = (id) => api.delete(`${ADMIN_BASE}/users/${id}`);

// Jeux
export const getGames = () => api.get(`${ADMIN_BASE}/games`);
export const updateGame = (id, data) => api.put(`${ADMIN_BASE}/games/${id}`, data);
export const deleteGame = (id) => api.delete(`${ADMIN_BASE}/games/${id}`);
export const restoreGame = (id) => api.patch(`${ADMIN_BASE}/games/${id}/restore`);
// Création par upload ZIP
export const createGame = (formData) =>
  api.post(`${ADMIN_BASE}/games/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// Abonnements
export const getSubscriptions = () => api.get(`${ADMIN_BASE}/subscriptions`);
export const cancelSubscription = (userId, reason) =>
  api.post(`${ADMIN_BASE}/subscriptions/cancel/${userId}?reason=${encodeURIComponent(reason)}`);
export const revokeSubscription = (userId) =>
  api.post(`${ADMIN_BASE}/subscriptions/revoke/${userId}`);

// Statistiques
export const getStats = () => api.get(`${ADMIN_BASE}/stats`);