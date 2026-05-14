import { create } from "zustand";

/**
 * Store global Zustand.
 *
 * Contient :
 *  - user         : données de l'utilisateur connecté
 *  - subscription : abonnement actif de l'utilisateur
 */
const useStore = create((set) => ({
  // ── Auth ──────────────────────────────────────────────────────
  user:  JSON.parse(localStorage.getItem("user"))  || null,
  token: localStorage.getItem("token")              || null,

  setUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
  },

  setToken: (token) => {
    localStorage.setItem("token", token);
    set({ token });
  },

  logout: () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    set({ user: null, token: null, subscription: null });
  },

  // ── Subscription ─────────────────────────────────────────────
  subscription: null,
  setSubscription: (subscription) => set({ subscription }),

  // ── Helpers ───────────────────────────────────────────────────
  isLoggedIn:   () => !!localStorage.getItem("token"),
  isPremium:    () => {
    const sub = useStore.getState().subscription;
    return sub?.active === true;
  },
  isAdmin:      () => {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.role === "ADMIN";
  },
}));

export default useStore;