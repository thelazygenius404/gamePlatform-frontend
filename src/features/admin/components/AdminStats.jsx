import { useEffect, useState } from 'react';
import { getStats } from '../../../shared/services/adminService';
import { Loader } from '../../../shared/components/Loader';

export default function AdminStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStats()
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!stats) return <p className="text-red-400">Erreur de chargement</p>;

  const cards = [
    { label: 'Utilisateurs', value: stats.totalUsers, color: 'text-indigo-400' },
    { label: 'Actifs', value: stats.activeUsers, color: 'text-green-400' },
    { label: 'Jeux', value: stats.totalGames, color: 'text-blue-400' },
    { label: 'Scores enregistrés', value: stats.totalScores, color: 'text-yellow-400' },
    { label: 'Abonnements actifs', value: stats.activeSubscriptions, color: 'text-pink-400' },
    { label: 'Revenus (€)', value: `${stats.totalRevenue.toFixed(2)} €`, color: 'text-emerald-400' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Statistiques globales</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-gray-800 p-4 rounded-xl text-center">
            <div className="text-sm text-gray-500">{c.label}</div>
            <div className={`text-2xl font-black ${c.color}`}>{c.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}