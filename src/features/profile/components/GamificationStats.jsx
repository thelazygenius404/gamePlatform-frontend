// src/features/profile/components/GamificationStats.jsx
import { useEffect, useState } from "react";
import gamificationService from "../../../shared/services/gamificationService.js";
import { Loader } from "../../../shared/components/Loader.jsx";

const BADGE_TYPE_EMOJI = {
  FIRST_GAME:      "🎮",
  PLAYS_COUNT:     "🕹️",
  SCORE_MILESTONE: "⭐",
  LEVEL_REACHED:   "🏆",
  SPECIAL:         "💎",
};

/**
 * Retourne une classe de gradient Tailwind en fonction du niveau.
 * Découpage : 1-5 → gradients spécifiques, 6-10, 11-20, 21-50, 50+ → gradients plus "puissants"
 */
function levelGradientClass(level) {
  if (level <= 1)  return "from-gray-500 to-gray-600";
  if (level <= 2)  return "from-green-600 to-green-700";
  if (level <= 3)  return "from-blue-600 to-blue-700";
  if (level <= 5)  return "from-purple-600 to-purple-700";
  if (level <= 10) return "from-yellow-500 to-orange-500";
  if (level <= 20) return "from-red-600 to-pink-600";
  if (level <= 50) return "from-pink-600 to-rose-700";
  // 51 et plus → gradient mythique
  return "from-yellow-300 via-orange-400 to-red-500";
}

export default function GamificationStats({ userId }) {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    gamificationService.getStats(userId)
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <Loader text="Chargement des stats..." />;
  if (!stats)  return null;

  const gradientClass = levelGradientClass(stats.level);
  const earnedBadges  = stats.badges?.filter(b => b.earned)   ?? [];
  const lockedBadges  = stats.badges?.filter(b => !b.earned)  ?? [];

  return (
    <div className="space-y-4">
      {/* ── Points & Niveau ── */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
        <h2 className="font-semibold text-white">⚡ Progression</h2>

        {/* Niveau actuel */}
        <div className={`bg-gradient-to-r ${gradientClass} rounded-xl p-4 flex items-center justify-between`}>
          <div>
            <div className="text-xs text-white/70 uppercase tracking-widest">Niveau</div>
            <div className="text-3xl font-extrabold text-white">{stats.level}</div>
            <div className="text-sm font-semibold text-white/90">{stats.levelLabel}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/70">Points totaux</div>
            <div className="text-2xl font-bold text-white">{stats.points}</div>
          </div>
        </div>

        {/* Barre de progression */}
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progression vers Nv{stats.level + 1}</span>
            <span>{stats.progressPercent}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${gradientClass} rounded-full transition-all duration-700`}
              style={{ width: `${stats.progressPercent}%` }}
            />
          </div>
          {stats.pointsToNextLevel > 0 && (
            <p className="text-xs text-gray-600 mt-1 text-right">
              encore {stats.pointsToNextLevel} pts
            </p>
          )}
        </div>

        {/* Stats rapides */}
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Parties jouées", stats.totalPlays,          "text-white"],
            ["Badges obtenus", earnedBadges.length,        "text-yellow-400"],
            ["Notifications",  stats.unreadNotifications,  "text-indigo-400"],
          ].map(([label, value, color]) => (
            <div key={label} className="bg-gray-800 rounded-xl p-3 text-center">
              <div className="text-xs text-gray-500 mb-1">{label}</div>
              <div className={`font-bold text-lg ${color}`}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Badges obtenus ── */}
      {earnedBadges.length > 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
          <h2 className="font-semibold text-white">
            🏅 Badges obtenus
            <span className="ml-2 text-xs font-normal text-yellow-400 border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 rounded-full">
              {earnedBadges.length}
            </span>
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {earnedBadges.map(badge => (
              <div key={badge.id}
                className="flex items-center gap-3 bg-yellow-500/5 border border-yellow-500/20 rounded-xl p-3">
                <span className="text-2xl">
                  {BADGE_TYPE_EMOJI[badge.type] ?? "🏅"}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{badge.name}</div>
                  <div className="text-xs text-gray-500 truncate">{badge.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Badges à débloquer ── */}
      {lockedBadges.length > 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
          <h2 className="font-semibold text-gray-500">
            🔒 Badges à débloquer
            <span className="ml-2 text-xs font-normal text-gray-600">
              {lockedBadges.length} restants
            </span>
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {lockedBadges.map(badge => (
              <div key={badge.id}
                className="flex items-center gap-3 bg-gray-800/50 border border-gray-700/50 rounded-xl p-3 opacity-60">
                <span className="text-2xl grayscale">
                  {BADGE_TYPE_EMOJI[badge.type] ?? "🏅"}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-gray-400 truncate">{badge.name}</div>
                  <div className="text-xs text-gray-600 truncate">{badge.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
