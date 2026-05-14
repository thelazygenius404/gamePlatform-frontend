import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth }     from "../../../shared/hooks/useAuth.js";
import billingService  from "../../../shared/services/billingService.js";
import { generateStripeSession } from "../../../shared/utils/helpers.js";
import { PLAN_PRICES } from "../../../shared/utils/constants.js";

const FEATURES = [
  "Accès à tous les jeux premium",
  "Multiplicateur de points ×2",
  "Badge exclusif abonné",
  "Sans publicité",
  "Historique de scores illimité",
];

export default function PricingPage() {
  const [plan,    setPlan]    = useState("MONTHLY");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const { user, isLoggedIn }  = useAuth();
  const navigate              = useNavigate();

  const handleSubscribe = async () => {
    if (!isLoggedIn) { navigate("/login"); return; }
    setError(""); setLoading(true);
    try {
      const sessionId = generateStripeSession();
      await billingService.createSubscription(user.id, plan, sessionId);
      // Simule la confirmation Stripe immédiatement
      await billingService.activate(sessionId);
      navigate("/profile");
    } catch (e) {
  const serverMessage = e.response?.data?.message || "";
  
  // Sécurité : On ne montre jamais les détails techniques de la DB
  if (serverMessage.includes("duplicate key error")) {
    setError("Vous possédez déjà un abonnement actif !");
  } else if (e.response?.status === 500) {
    setError("Un problème technique est survenu. Veuillez réessayer plus tard.");
  } else {
    setError("Erreur lors de la souscription.");
  }
} finally {
  setLoading(false);
}
  };

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-8">

      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-white">
          Passe à <span className="text-yellow-400">Premium</span>
        </h1>
        <p className="text-gray-400">Débloque tous les jeux et double tes points.</p>
      </div>

      {/* Plan toggle */}
      <div className="flex justify-center gap-3">
        {["MONTHLY", "YEARLY"].map(p => (
          <button
            key={p}
            onClick={() => setPlan(p)}
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm border transition-all ${
              plan === p
                ? "bg-yellow-500 text-black border-yellow-400"
                : "bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-500"
            }`}
          >
            {PLAN_PRICES[p].label}
            {p === "YEARLY" && (
              <span className="ml-2 bg-green-500/20 text-green-400 text-xs px-1.5 py-0.5 rounded">
                -20%
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Pricing card */}
      <div className="bg-gray-900 border border-yellow-500/30 rounded-2xl p-8 space-y-6">

        <div className="text-center">
          <div className="text-5xl font-extrabold text-white">
            {PLAN_PRICES[plan].price}
          </div>
          <div className="text-gray-500 text-sm mt-1">{PLAN_PRICES[plan].duration}</div>
        </div>

        <ul className="space-y-3">
          {FEATURES.map(f => (
            <li key={f} className="flex items-center gap-3 text-sm text-gray-300">
              <span className="text-green-400">✓</span> {f}
            </li>
          ))}
        </ul>

        {error && (
          <p className="text-sm text-red-400 bg-red-900/20 border border-red-800 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <button
          onClick={handleSubscribe}
          disabled={loading}
          className="w-full bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-black font-bold py-3.5 rounded-xl transition-colors text-base"
        >
          {loading ? "Traitement..." : `S'abonner ${PLAN_PRICES[plan].label}`}
        </button>

        <p className="text-center text-xs text-gray-600">
          Résiliation possible à tout moment · Accès maintenu jusqu'à la fin de la période
        </p>
      </div>
    </div>
  );
}