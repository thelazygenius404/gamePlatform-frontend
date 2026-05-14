import api from "./api.js";

const billingService = {
  createSubscription: (userId, plan, stripeSessionId) =>
    api.post("/subscriptions", { userId, plan, stripeSessionId }).then(r => r.data),

  activate: (stripeSessionId) =>
    api.post(`/subscriptions/activate/${stripeSessionId}`).then(r => r.data),

  cancel: (userId, reason = "") =>
    api.post(`/subscriptions/cancel/${userId}`, null, { params: { reason } }).then(r => r.data),

  getByUser: (userId) =>
    api.get(`/subscriptions/${userId}`).then(r => r.data),

  isPremium: (userId) =>
    api.get(`/subscriptions/${userId}/premium`).then(r => r.data),

  getPaymentHistory: (userId) =>
    api.get(`/subscriptions/${userId}/payments`).then(r => r.data),
};

export default billingService;