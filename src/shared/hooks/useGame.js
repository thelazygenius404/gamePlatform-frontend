// useGame.js
import { useState, useEffect } from "react";
import gameService from "../services/gameService.js";

export function useGames() {
  const [games,   setGames]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    gameService.getAll()
      .then(setGames)
      .catch(() => setError("Impossible de charger les jeux."))
      .finally(() => setLoading(false));
  }, []);

  return { games, loading, error };
}

export function useGame(slug) {
  const [game,    setGame]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    if (!slug) return;
    gameService.getBySlug(slug)
      .then(setGame)
      .catch(() => setError("Jeu introuvable."))
      .finally(() => setLoading(false));
  }, [slug]);

  return { game, loading, error };
}