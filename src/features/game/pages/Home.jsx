import { useEffect, useState } from "react";
import { useGames } from "../../../shared/hooks/useGame.js";
import { GameCard } from "../../../shared/components/GameCard.jsx";
import { Loader } from "../../../shared/components/Loader.jsx";
import { DIFFICULTY_LABELS } from "../../../shared/utils/constants.js";
import api from "../../../shared/services/api.js";

const DIFFICULTIES = ["Tous", "EASY", "MEDIUM", "HARD", "EXPERT"];

export default function Home() {
  const { games, loading, error } = useGames();
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("Tous");
  const [showPremium, setShowPremium] = useState("all");
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(true);

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => setCategories(res.data))
      .catch(console.error);
  }, []);

  const filtered = games.filter((g) => {
    const matchSearch = g.title.toLowerCase().includes(search.toLowerCase());
    const matchDiff = difficulty === "Tous" || g.difficulty === difficulty;
    const matchPremium =
      showPremium === "all"
        ? true
        : showPremium === "free"
        ? !g.isPremium
        : g.isPremium;
    const matchCat =
      !selectedCat || (g.categoryIds || []).includes(selectedCat);
    return matchSearch && matchDiff && matchPremium && matchCat;
  });

  const activeFiltersCount = [
    search !== "",
    difficulty !== "Tous",
    showPremium !== "all",
    selectedCat !== null,
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    setSearch("");
    setDifficulty("Tous");
    setShowPremium("all");
    setSelectedCat(null);
  };

  const popular = [...games]
    .sort((a, b) => b.plays30d - a.plays30d)
    .slice(0, 4);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="text-center py-12 space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">
          Joue. Gagne. <span className="text-indigo-400">Domine.</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Des dizaines de mini-jeux, un leaderboard mondial et un système de récompenses.
        </p>
      </div>

      {/* Populaires */}
      {popular.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-white mb-4">🔥 Populaires</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popular.map((g) => (
              <GameCard key={g.id} game={g} />
            ))}
          </div>
        </section>
      )}

      {/* Filtres améliorés */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          {/* Recherche toujours visible */}
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Rechercher un jeu..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2 top-2 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Badge filtres actifs */}
            {activeFiltersCount > 0 && (
              <span
                className="bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full cursor-pointer"
                onClick={clearAllFilters}
                title="Effacer tous les filtres"
              >
                {activeFiltersCount} filtre{activeFiltersCount > 1 ? "s" : ""}
              </span>
            )}
            {/* Bouton replier/déplier */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="text-sm px-3 py-2 bg-gray-800 border border-gray-700 text-gray-400 rounded-lg hover:border-gray-500 transition-colors"
            >
              {filtersOpen ? "▼ Cacher les filtres" : "▲ Afficher les filtres"}
            </button>
            {/* Bouton effacer tout */}
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm px-3 py-2 bg-red-900/20 border border-red-800 text-red-400 rounded-lg hover:bg-red-900/30 transition-colors"
              >
                Effacer tout
              </button>
            )}
          </div>
        </div>

        {/* Panneau de filtres (repliable) */}
        {filtersOpen && (
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 mb-6 space-y-4">
            {/* Difficulté */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Difficulté
              </h3>
              <div className="flex gap-2 flex-wrap">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                      difficulty === d
                        ? "bg-indigo-600 border-indigo-500 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    {DIFFICULTY_LABELS[d] || d}
                  </button>
                ))}
              </div>
            </div>

            {/* Type d'accès */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Type d'accès
              </h3>
              <div className="flex gap-2">
                {[
                  ["all", "Tous"],
                  ["free", "Gratuit"],
                  ["premium", "Premium"],
                ].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setShowPremium(val)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                      showPremium === val
                        ? "bg-yellow-500/20 border-yellow-500 text-yellow-400"
                        : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Catégories */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Catégories
              </h3>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setSelectedCat(null)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                    !selectedCat
                      ? "bg-indigo-600 border-indigo-500 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500"
                  }`}
                >
                  Toutes
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCat(cat.id)}
                    className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                      selectedCat === cat.id
                        ? "bg-indigo-600 border-indigo-500 text-white"
                        : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Résultats */}
        {loading && <Loader />}
        {error && <p className="text-red-400 text-sm">{error}</p>}
        {!loading && !error && (
          <>
            <p className="text-xs text-gray-600 mb-4">
              {filtered.length} jeu(x) trouvé(s)
            </p>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-gray-600">
                <div className="text-4xl mb-3">🎮</div>
                Aucun jeu ne correspond à ta recherche.
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filtered.map((g) => (
                  <GameCard key={g.id} game={g} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}