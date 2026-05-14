import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import scoreService from "../../../shared/services/scoreService.js";
import gameService  from "../../../shared/services/gameService.js";
import { Loader }   from "../../../shared/components/Loader.jsx";
import { formatDate } from "../../../shared/utils/helpers.js";

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Leaderboard() {
  const { gameId } = useParams();
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    scoreService.getLeaderboard(gameId)
      .then(setData)
      .catch(() => setError("Impossible de charger le classement."))
      .finally(() => setLoading(false));
  }, [gameId]);

  if (loading) return <Loader />;
  if (error)   return <p className="text-red-400 text-center py-16">{error}</p>;
  if (!data)   return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">🏆 Classement</h1>
          <p className="text-gray-400 text-sm">{data.gameTitle}</p>
        </div>
        <Link
          to={`/games/${data.gameTitle?.toLowerCase().replace(/ /g, "-")}`}
          className="text-sm text-indigo-400 hover:text-indigo-300"
        >
          ← Retour au jeu
        </Link>
      </div>

      {/* Podium top 3 */}
      {data.topScores?.length >= 3 && (
        <div className="grid grid-cols-3 gap-3 mb-2">
          {[data.topScores[1], data.topScores[0], data.topScores[2]].map((s, i) => {
            const realRank = i === 1 ? 1 : i === 0 ? 2 : 3;
            if (!s) return <div key={i} />;
            return (
              <div
                key={s.id}
                className={`rounded-xl p-4 text-center border ${
                  realRank === 1
                    ? "bg-yellow-500/10 border-yellow-500/40"
                    : "bg-gray-900 border-gray-800"
                } ${realRank === 1 ? "order-2" : ""}`}
              >
                <div className="text-2xl mb-1">{MEDALS[realRank - 1]}</div>
                <div className="text-xs text-gray-400 truncate">{s.pseudo || "Joueur"}...</div>
                <div className="text-lg font-bold text-white mt-1">{s.value}</div>
                <div className="text-xs text-gray-600">pts</div>
              </div>
            );
          })}
        </div>
      )}

      {/* Liste complète */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 text-xs text-gray-600 px-4 py-2 border-b border-gray-800">
          <span className="col-span-1">#</span>
          <span className="col-span-5">Joueur</span>
          <span className="col-span-3 text-right">Score</span>
          <span className="col-span-3 text-right">Date</span>
        </div>

        {data.topScores?.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            <div className="text-3xl mb-2">📊</div>
            Aucun score pour ce jeu.
          </div>
        )}

        {data.topScores?.map((s, i) => (
          <div
            key={s.id}
            className={`grid grid-cols-12 items-center px-4 py-3 border-b border-gray-800/50 last:border-0 ${
              i === 0 ? "bg-yellow-500/5" : "hover:bg-gray-800/30"
            } transition-colors`}
          >
            <span className="col-span-1 font-bold text-gray-400">
              {MEDALS[i] ?? `${i + 1}`}
            </span>
            <span className="col-span-5 text-sm text-white font-medium truncate">
              {s.pseudo || s.userId?.slice(0, 12)}
            </span>
            <span className="col-span-3 text-right font-bold text-indigo-400">{s.value}</span>
            <span className="col-span-3 text-right text-xs text-gray-600">{formatDate(s.playedAt)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}