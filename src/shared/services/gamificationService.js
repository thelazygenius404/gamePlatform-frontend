// src/shared/services/gamificationService.js
import api from "./api.js";

const gamificationService = {

  /** Statistiques complètes : points, niveau, badges, progression */
  getStats: (userId) =>
    api.get(`/gamification/stats/${userId}`).then(r => r.data),

  /** Tous les badges disponibles sur la plateforme */
  getAllBadges: () =>
    api.get("/gamification/badges").then(r => r.data),

  /** Notifications non lues d'un utilisateur */
  getNotifications: (userId) =>
    api.get(`/gamification/notifications/${userId}`).then(r => r.data),

  /** Marque toutes les notifications comme lues */
  markAllRead: (userId) =>
    api.put(`/gamification/notifications/${userId}/read`).then(r => r.data),
};

export default gamificationService;