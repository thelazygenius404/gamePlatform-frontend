import { useEffect, useState } from 'react';
import categoryService from '../../../shared/services/categoryService';
import { Loader } from '../../../shared/components/Loader';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    label: '',
    slug: '',
    description: '',
    iconUrl: '',
    isActive: true
  });

  // Charger la liste des catégories
  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ label: '', slug: '', description: '', iconUrl: '', isActive: true });
    setShowForm(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      label: cat.label,
      slug: cat.slug,
      description: cat.description || '',
      iconUrl: cat.iconUrl || '',
      isActive: cat.isActive
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await categoryService.update(editing.id, form);
      } else {
        await categoryService.create(form);
      }
      await fetchCategories(); // recharger la liste
      setShowForm(false);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette catégorie ?')) {
      await categoryService.delete(id);
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Catégories</h2>
        <button onClick={openCreate} className="bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold">
          + Ajouter
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-800 p-4 rounded-lg mb-4 space-y-3">
          <input
            placeholder="Label"
            value={form.label}
            onChange={e => setForm({ ...form, label: e.target.value })}
            required
            className="w-full p-2 bg-gray-700 rounded"
          />
          <input
            placeholder="Slug"
            value={form.slug}
            onChange={e => setForm({ ...form, slug: e.target.value })}
            required
            className="w-full p-2 bg-gray-700 rounded"
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            className="w-full p-2 bg-gray-700 rounded"
          />
          <input
            placeholder="URL icône"
            value={form.iconUrl}
            onChange={e => setForm({ ...form, iconUrl: e.target.value })}
            className="w-full p-2 bg-gray-700 rounded"
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={e => setForm({ ...form, isActive: e.target.checked })}
            />
            Actif
          </label>
          <div className="flex gap-2">
            <button type="submit" className="bg-indigo-600 px-4 py-2 rounded-lg text-sm font-bold">
              {editing ? 'Modifier' : 'Créer'}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="bg-gray-600 px-4 py-2 rounded-lg text-sm">
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-800">
              <th className="p-2">Label</th>
              <th className="p-2">Slug</th>
              <th className="p-2">Actif</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(cat => (
              <tr key={cat.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                <td className="p-2">{cat.label}</td>
                <td className="p-2 text-gray-400">{cat.slug}</td>
                <td className="p-2">{cat.active ? '✅' : '❌'}</td>
                <td className="p-2 flex gap-2">
                  <button onClick={() => openEdit(cat)} className="bg-blue-600 px-2 py-1 rounded text-xs">
                    Modifier
                  </button>
                  <button onClick={() => handleDelete(cat.id)} className="bg-red-600 px-2 py-1 rounded text-xs">
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}