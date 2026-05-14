export function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("fr-FR", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

/** Calcule les points gagnés */
export function calcPoints(score, multiplier) {
  return Math.round(score * multiplier);
}

/** Tronque un texte à N caractères */
export function truncate(str, n = 60) {
  if (!str) return "";
  return str.length > n ? str.slice(0, n) + "…" : str;
}

/** Génère un ID Stripe simulé */
export function generateStripeSession() {
  return "cs_test_" + Math.random().toString(36).slice(2, 18);
}   