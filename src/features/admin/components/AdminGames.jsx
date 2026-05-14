import { useEffect, useState } from 'react';
import {
  getGames, createGame, updateGame, deleteGame, restoreGame
} from '../../../shared/services/adminService';
import categoryService from '../../../shared/services/categoryService';
import { Loader } from '../../../shared/components/Loader';

export default function AdminGames() {
  const [games, setGames] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [file, setFile] = useState(null);
  const [selectedCats, setSelectedCats] = useState([]);

  const [form, setForm] = useState({
    title: '', slug: '', description: '',
    thumbnailUrl: '', difficulty: 'EASY', isPremium: false,
    multiplier: 1
  });

  useEffect(() => {
    Promise.all([getGames(), categoryService.getAll()])
      .then(([gamesRes, cats]) => {
        setGames(gamesRes.data);
        setAllCategories(cats);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [refresh]);

  const openCreate = () => {
    setEditingGame(null);
    setForm({
      title: '', slug: '', description: '',
      thumbnailUrl: '', difficulty: 'EASY', isPremium: false,
      multiplier: 1
    });
    setSelectedCats([]);
    setFile(null);
    setShowForm(true);
  };

  const openEdit = (game) => {
    setEditingGame(game);
    setForm({
      title: game.title,
      slug: game.slug,
      description: game.description,
      gameUrl: game.gameUrl || '',
      thumbnailUrl: game.thumbnailUrl || '',
      difficulty: game.difficulty,
      isPremium: game.isPremium,
      multiplier: game.multiplier
    });
    setSelectedCats(game.categoryIds || []);
    setFile(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingGame) {
        await updateGame(editingGame.id, { ...form, categoryIds: selectedCats });
      } else {
        if (!file) {
          alert("Veuillez sélectionner un fichier ZIP.");
          return;
        }
        const formData = new FormData();
        formData.append('title', form.title);
        formData.append('slug', form.slug);
        formData.append('description', form.description);
        formData.append('difficulty', form.difficulty);
        formData.append('isPremium', form.isPremium);
        formData.append('multiplier', form.multiplier);
        formData.append('thumbnailUrl', form.thumbnailUrl || '');
        formData.append('file', file);
        // Envoi des catégories (plusieurs valeurs pour le même paramètre)
        selectedCats.forEach(catId => formData.append('categoryIds', catId));

        await createGame(formData);
      }
      setShowForm(false);
      setRefresh(r => r + 1);
    } catch (err) {
      alert('Erreur : ' + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer ce jeu ?')) {
      await deleteGame(id);
      setRefresh(r => r + 1);
    }
  };

  const handleRestore = async (id) => {
    await restoreGame(id);
    setRefresh(r => r + 1);
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Jeux</h2>
        <button onClick={openCreate} className="bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold">
          + Ajouter
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded-lg mb-4 space-y-3">
          <input placeholder="Titre" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="w-full p-2 bg-gray-700 rounded" />
          <input placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} required className="w-full p-2 bg-gray-700 rounded" disabled={!!editingGame} />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full p-2 bg-gray-700 rounded" />
          <input placeholder="URL miniature (facultatif)" value={form.thumbnailUrl} onChange={e => setForm({ ...form, thumbnailUrl: e.target.value })} className="w-full p-2 bg-gray-700 rounded" />
          <select value={form.difficulty} onChange={e => setForm({ ...form, difficulty: e.target.value })} className="w-full p-2 bg-gray-700 rounded">
            <option>EASY</option>
            <option>MEDIUM</option>
            <option>HARD</option>
          </select>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.isPremium} onChange={e => setForm({ ...form, isPremium: e.target.checked })} />
            Premium
          </label>
          <input type="number" placeholder="Multiplicateur" value={form.multiplier} onChange={e => setForm({ ...form, multiplier: Number(e.target.value) })} className="w-full p-2 bg-gray-700 rounded" />

          {/* Sélecteur de catégories */}
          <div>
            <label className="text-sm text-gray-400">Catégories</label>
            <div className="flex flex-wrap gap-3 mt-1">
              {allCategories.map(cat => (
                <label key={cat.id} className="flex items-center gap-1 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedCats.includes(cat.id)}
                    onChange={e => {
                      if (e.target.checked) setSelectedCats([...selectedCats, cat.id]);
                      else setSelectedCats(selectedCats.filter(id => id !== cat.id));
                    }}
                  />
                  {cat.label}
                </label>
              ))}
            </div>
          </div>

          {!editingGame && (
            <div>
              <label className="text-sm text-gray-400">Package ZIP du jeu</label>
              <input type="file" accept=".zip" onChange={e => setFile(e.target.files[0])} required className="w-full p-2 bg-gray-700 rounded text-white" />
            </div>
          )}

          <div className="flex gap-2">
            <button type="submit" className="bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold">
              {editingGame ? 'Modifier' : 'Déployer le jeu'}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="bg-gray-600 px-4 py-2 rounded-lg text-sm">Annuler</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-800">
              <th className="p-2">Titre</th>
              <th className="p-2">Slug</th>
              <th className="p-2">Catégories</th>
              <th className="p-2">Actif</th>
              <th className="p-2">Premium</th>
              <th className="p-2">Diff.</th>
              <th className="p-2">×</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {games.map((game) => (
              <tr key={game.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                <td className="p-2">{game.title}</td>
                <td className="p-2 text-gray-400">{game.slug}</td>
                <td className="p-2 text-xs text-gray-400">
                  {(game.categoryIds || []).map(cid => {
                    const cat = allCategories.find(c => c.id === cid);
                    return cat ? <span key={cid} className="mr-1 bg-gray-700 px-1.5 py-0.5 rounded">{cat.label}</span> : null;
                  })}
                </td>
                <td className="p-2">{game.isActive ? '✅' : '❌'}</td>
                <td className="p-2">{game.isPremium ? '⭐' : ''}</td>
                <td className="p-2">{game.difficulty}</td>
                <td className="p-2">{game.multiplier}</td>
                <td className="p-2 flex gap-2">
                  <button onClick={() => openEdit(game)} className="bg-blue-600 px-2 py-1 rounded text-xs">Modifier</button>
                  {game.isActive ? (
                    <button onClick={() => handleDelete(game.id)} className="bg-red-600 px-2 py-1 rounded text-xs">Désactiver</button>
                  ) : (
                    <button onClick={() => handleRestore(game.id)} className="bg-green-600 px-2 py-1 rounded text-xs">Restaurer</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}