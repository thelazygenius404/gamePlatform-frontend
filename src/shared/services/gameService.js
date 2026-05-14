// ════════════════════════════════════════════════════════════════
// gameService.js
// ════════════════════════════════════════════════════════════════
import api from "./api.js";
const gameService = {
  // Enlever le "/" devant "games" pour qu'il devienne relatif au baseURL
  getAll:      ()          => api.get("games").then(r => r.data),
  getBySlug:   (slug)      => api.get(`games/slug/${slug}`).then(r => r.data),
  getById:     (id)        => api.get(`games/${id}`).then(r => r.data),
  create:      (data)      => api.post("games", data).then(r => r.data),
  update:      (id, data)  => api.put(`games/${id}`, data).then(r => r.data),
  delete:      (id)        => api.delete(`games/${id}`).then(r => r.data),
  getCategories: ()        => api.get("categories").then(r => r.data),
};

export default gameService;