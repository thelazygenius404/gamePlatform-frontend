import api from "./api.js";

const scoreService = {
  submit: (userId, gameId, value, duration) =>
    api.post("/scores", { userId, gameId, value, duration }).then(r => r.data),

  getLeaderboard: (gameId) =>
    api.get(`/scores/leaderboard/${gameId}`).then(r => r.data),

  getPersonalBest: (userId, gameId) =>
    api.get("/scores/best", { params: { userId, gameId } }).then(r => r.data),
};

export default scoreService;