import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGame } from "../../../shared/hooks/useGame.js";
import { useAuth } from "../../../shared/hooks/useAuth.js";
import { Loader }  from "../../../shared/components/Loader.jsx";
import scoreService from "../../../shared/services/scoreService.js";
import { calcPoints } from "../../../shared/utils/helpers.js";

export default function GamePage() {
  const { slug }    = useParams();
  const navigate    = useNavigate();
  const { game, loading, error } = useGame(slug);
  const { user }    = useAuth();
  const iframeRef   = useRef(null);

  const [score,    setScore]    = useState(null);
  const [duration, setDuration] = useState(0);
  const [saving,   setSaving]   = useState(false);
  const [saved,    setSaved]    = useState(false);

  // ── Écoute postMessage du jeu HTML5 ──────────────────────────
  useEffect(() => {
    const handler = (event) => {
      if (event.data?.type !== "GAME_OVER") return;
      const finalScore    = event.data.score    ?? 0;
      const finalDuration = event.data.duration ?? 0;
      setScore(finalScore);
      setDuration(finalDuration);
      submitScore(finalScore, finalDuration);
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [game]);

  const submitScore = async (value, dur) => {
    if (!game || !user) return;
    setSaving(true);
    try {
      await scoreService.submit(user.id, game.id, value, dur);
      setSaved(true);
    } catch (e) {
      console.error("Erreur soumission score:", e);
    } finally {
      setSaving(false);
    }
  };

  const handleReplay = () => {
    setScore(null);
    setSaved(false);
    iframeRef.current?.contentWindow?.location.reload();
  };

  if (loading) return <Loader />;
  if (error)   return <p className="text-red-400 text-center py-16">{error}</p>;
  if (!game)   return null;
    console.log("URL chargée dans l’iframe :", game.gameUrl);


  return (
    <div className="flex flex-col items-center gap-4">

      {/* Header */}
      <div className="w-full max-w-3xl flex items-center justify-between">
        <button
          onClick={() => navigate(`/games/${slug}`)}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          ← Retour
        </button>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white">{game.title}</span>
          {game.isPremium && (
            <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-0.5 rounded-full">
              ⭐ PREMIUM
            </span>
          )}
        </div>
        <span className="text-xs text-gray-600">×{game.multiplier} pts</span>
      </div>

      {/* Game frame */}
      <div className="relative w-full max-w-3xl">
        <iframe
  ref={iframeRef}
  src={`http://localhost:8080${game.gameUrl}`}
  title={game.title}
  className="w-full rounded-xl border border-gray-800 bg-gray-950"
  style={{ height: "500px" }}
/>


        {/* Score overlay après GAME_OVER */}
        {score !== null && (
          <div className="absolute inset-0 bg-black/85 rounded-xl flex flex-col items-center justify-center gap-5">
            <div className="text-5xl font-extrabold text-white">{score}</div>
            <div className="text-gray-400 text-sm">Score brut</div>

            <div className="flex items-center gap-2 bg-indigo-900/40 border border-indigo-700 rounded-xl px-6 py-3">
              <span className="text-indigo-300 text-sm">Points gagnés :</span>
              <span className="text-2xl font-bold text-indigo-400">
                +{calcPoints(score, game.multiplier)}
              </span>
            </div>

            {saving && <p className="text-xs text-gray-500">Enregistrement du score...</p>}
            {saved  && <p className="text-xs text-green-400">✓ Score enregistré !</p>}

            <div className="flex gap-3">
              <button
                onClick={handleReplay}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors"
              >
                🔄 Rejouer
              </button>
              <button
                onClick={() => navigate(`/leaderboard/${game.id}`)}
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors"
              >
                🏆 Classement
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div className="w-full max-w-3xl grid grid-cols-3 gap-3">
        {[
          ["Score actuel",  score ?? "—",                    "text-white"],
          ["Points gagnés", score ? calcPoints(score, game.multiplier) : "—", "text-indigo-400"],
          ["Parties jouées",game.plays30d,                   "text-gray-300"],
        ].map(([label, value, color]) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-3 text-center">
            <div className="text-xs text-gray-500 mb-1">{label}</div>
            <div className={`font-bold text-lg ${color}`}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}