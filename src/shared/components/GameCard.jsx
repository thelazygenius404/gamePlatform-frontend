import { Link } from "react-router-dom";
import { getGameThumbnail } from "../../assets/images/index.js";
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from "../utils/constants.js";
import { truncate } from "../utils/helpers.js";

export function GameCard({ game }) {

  /**
   * Priorité de l'image :
   * 1. thumbnailUrl depuis la BDD (URL externe ou /public/...)
   * 2. Image importée depuis src/assets/images/ via le slug
   * 3. Emoji 🎮 si rien de trouvé
   */
  const localImage  = getGameThumbnail(game.slug);
  const displaySrc  = game.thumbnailUrl || localImage;

  return (
    <div className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all duration-200 hover:-translate-y-1">

      {/* Thumbnail */}
      <div className="relative h-36 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 overflow-hidden">
        {displaySrc ? (
          <img
            src={displaySrc}
            alt={game.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
          className="emoji-fallback absolute inset-0 items-center justify-center text-4xl"
          style={{ display: displaySrc ? "none" : "flex" }}
        >
          🎮
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          {game.isPremium && (
            <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">
              ⭐ PREMIUM
            </span>
          )}
        </div>
        <div className="absolute top-2 right-2">
          <span className={`text-xs border px-2 py-0.5 rounded-full bg-gray-950/70 ${
            DIFFICULTY_COLORS[game.difficulty] || "text-gray-400 border-gray-600"
          }`}>
            {DIFFICULTY_LABELS[game.difficulty] || game.difficulty}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-white mb-1 truncate">{game.title}</h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {truncate(game.description, 70) || "Aucune description."}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">×{game.multiplier} pts</span>
          <Link
            to={`/games/${game.slug}`}
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
          >
            Jouer →
          </Link>
        </div>
      </div>
    </div>
  );
}