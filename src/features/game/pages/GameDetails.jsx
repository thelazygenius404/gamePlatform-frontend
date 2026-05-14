// src/features/game/pages/GameDetails.jsx
import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useGame }  from "../../../shared/hooks/useGame.js";
import { useAuth }  from "../../../shared/hooks/useAuth.js";
import { Loader }   from "../../../shared/components/Loader.jsx";
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from "../../../shared/utils/constants.js";
// Import de la fonction de miniature (même logique que GameCard)
import { getGameThumbnail } from "../../../assets/images/index.js";

export default function GameDetails() {
  const { slug }    = useParams();
  const navigate    = useNavigate();
  const { game, loading, error } = useGame(slug);
  const { isLoggedIn, isPremium, loadSubscription } = useAuth();

  // Recharge l'abonnement à chaque visite de cette page
  useEffect(() => { loadSubscription(); }, []);

  if (loading) return <Loader />;
  if (error)   return <p className="text-red-400 text-center py-16">{error}</p>;
  if (!game)   return null;

  const canPlay = !game.isPremium || isPremium;

  const handlePlay = () => {
    if (!isLoggedIn) { navigate("/login");   return; }
    if (!canPlay)    { navigate("/pricing"); return; }
    navigate(`/play/${slug}`);
  };

  /**
   * Priorité de l'image :
   * 1. thumbnailUrl depuis la BDD (URL externe ou /public/...)
   * 2. Image importée depuis src/assets/images/ via le slug
   * 3. Emoji 🎮 si rien de trouvé
   */
  const localImage = getGameThumbnail(game.slug);
  const displaySrc = game.thumbnailUrl || localImage;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link to="/games" className="text-sm text-gray-500 hover:text-white transition-colors">
        ← Catalogue
      </Link>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        {/* ---------- Miniature avec fallback ---------- */}
        <div className="relative h-48 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 overflow-hidden">
          {displaySrc ? (
            <img
              src={displaySrc}
              alt={game.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Si l'URL distante échoue → tente l'image locale
                if (localImage && e.target.src !== localImage) {
                  e.target.src = localImage;
                } else {
                  // Dernier recours → cache l'img, montre l'emoji
                  e.target.style.display = "none";
                  e.target.parentNode.querySelector(".emoji-fallback").style.display = "flex";
                }
              }}
            />
          ) : null}

          {/* Fallback emoji — visible si pas d'image du tout */}
          <div
            className="emoji-fallback absolute inset-0 flex items-center justify-center text-7xl"
            style={{ display: displaySrc ? "none" : "flex" }}
          >
            🎮
          </div>

          {/* Badge Premium */}
          {game.isPremium && (
            <span className="absolute top-4 left-4 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">
              ⭐ PREMIUM
            </span>
          )}
        </div>

        {/* Contenu de la carte */}
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white">{game.title}</h1>
              <p className="text-gray-400 text-sm mt-1">{game.description || "Aucune description."}</p>
            </div>
            <span className={`shrink-0 text-xs border px-2 py-1 rounded-full ${DIFFICULTY_COLORS[game.difficulty] || "text-gray-400 border-gray-600"}`}>
              {DIFFICULTY_LABELS[game.difficulty] || game.difficulty}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              ["Multiplicateur", `×${game.multiplier}`, "text-indigo-400"],
              ["Parties (30j)", game.plays30d, "text-white"],
              ["Score moyen", Math.round(game.averageScore), "text-white"],
            ].map(([label, value, color]) => (
              <div key={label} className="bg-gray-800 rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">{label}</div>
                <div className={`font-bold text-lg ${color}`}>{value}</div>
              </div>
            ))}
          </div>

          {/* CTA — 3 états */}
          {!isLoggedIn ? (
            <button onClick={handlePlay}
              className="w-full py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors">
              Se connecter pour jouer
            </button>
          ) : canPlay ? (
            <button onClick={handlePlay}
              className="w-full py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors">
              ▶ Jouer maintenant
            </button>
          ) : (
            <div className="space-y-2">
              <button onClick={handlePlay}
                className="w-full py-3 rounded-xl font-bold bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 border border-yellow-500/40 transition-colors">
                ⭐ Passer Premium pour jouer
              </button>
              <p className="text-center text-xs text-gray-600">Ce jeu est réservé aux membres premium</p>
            </div>
          )}

          <Link to={`/leaderboard/${game.id}`}
            className="block text-center text-sm text-indigo-400 hover:text-indigo-300">
            🏆 Voir le classement
          </Link>
        </div>
      </div>
    </div>
  );
}