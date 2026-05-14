// src/shared/hooks/useAuth.js
import { useEffect } from "react";
import useStore from "../../app/store.js";
import billingService from "../services/billingService.js";
import api from "../services/api.js";

export function useAuth() {
  const user              = useStore((s) => s.user);
  const token             = useStore((s) => s.token);
  const setUser           = useStore((s) => s.setUser);
  const setToken          = useStore((s) => s.setToken);
  const logout            = useStore((s) => s.logout);
  const subscription      = useStore((s) => s.subscription);
  const setSubscription   = useStore((s) => s.setSubscription);

  const isLoggedIn = !!token;
  const isAdmin    = user?.role === "ADMIN";
  const isPremium = isAdmin || subscription?.active === true;

  /**
   * Charge l'abonnement depuis le backend.
   */
  const loadSubscription = async () => {
    if (!user?.id) return;
    try {
      const sub = await billingService.getByUser(user.id);
      setSubscription(sub);
    } catch {
      setSubscription(null);
    }
  };

  // ═══════════════════════════════════════════════
  // Rechargement automatique après un refresh
  // ═══════════════════════════════════════════════
  useEffect(() => {
    if (token && !user?.email) {
      // On a un token JWT valide mais pas encore les infos user → on les demande
      api.get("/profile")
        .then((res) => {
          // Dans useAuth.js, après avoir reçu les données du profil :
setUser({
  id: res.data.id,
  pseudo: res.data.pseudo,
  email: res.data.email,
  role: res.data.role,
  avatarUrl: res.data.avatarUrl ? res.data.avatarUrl + "?t=" + Date.now() : null,
  level: res.data.level,
  points: res.data.points,
});
          // Recharge aussi l'abonnement
          billingService.getByUser(res.data.id)
            .then(setSubscription)
            .catch(() => setSubscription(null));
        })
        .catch(() => {
          // Token invalide → on nettoie tout
          setToken(null);
          setUser(null);
          setSubscription(null);
        });
    }
  }, [token]);

  return {
    user,
    token,
    setUser,
    setToken,
    logout,
    isLoggedIn,
    isPremium,
    isAdmin,
    subscription,
    loadSubscription,
  };
}