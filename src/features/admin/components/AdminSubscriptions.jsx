import { useEffect, useState } from 'react';
import {
  getSubscriptions, cancelSubscription, revokeSubscription
} from '../../../shared/services/adminService';
import { getUsers } from '../../../shared/services/adminService'; // déjà présent dans le service
import { Loader } from '../../../shared/components/Loader';

export default function AdminSubscriptions() {
  const [subs, setSubs] = useState([]);
  const [usersMap, setUsersMap] = useState({}); // userId → pseudo
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    // Charger les abonnements et les utilisateurs en parallèle
    Promise.all([getSubscriptions(), getUsers()])
      .then(([subsRes, usersRes]) => {
        setSubs(subsRes.data);
        // Construire un objet { userId: pseudo }
        const map = {};
        usersRes.data.forEach(user => {
          map[user.id] = user.pseudo || user.email; // fallback sur email si pseudo absent
        });
        setUsersMap(map);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [refresh]);

  const handleCancel = async (userId) => {
    const reason = prompt("Motif d'annulation :");
    if (!reason) return;
    try {
      await cancelSubscription(userId, reason);
      setRefresh(r => r + 1);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  const handleRevoke = async (userId) => {
    if (!window.confirm("Révoquer l'abonnement immédiatement ?")) return;
    try {
      await revokeSubscription(userId);
      setRefresh(r => r + 1);
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Abonnements</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-800">
              <th className="p-2">Utilisateur</th>
              <th className="p-2">Plan</th>
              <th className="p-2">Statut</th>
              <th className="p-2">Début</th>
              <th className="p-2">Fin</th>
              <th className="p-2">Jours rest.</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subs.map((sub) => (
              <tr key={sub.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                <td className="p-2">
                  {usersMap[sub.userId] || sub.userId}
                </td>
                <td className="p-2">{sub.plan}</td>
                <td className={`p-2 ${sub.status === 'ACTIVE' ? 'text-green-400' : 'text-gray-400'}`}>
                  {sub.status}
                </td>
                <td className="p-2">{sub.startDate?.split('T')[0]}</td>
                <td className="p-2">{sub.endDate?.split('T')[0]}</td>
                <td className="p-2">{sub.daysRemaining}</td>
                <td className="p-2 flex gap-2">
                  {sub.status === 'ACTIVE' && (
                    <>
                      <button onClick={() => handleCancel(sub.userId)} className="bg-yellow-600 px-2 py-1 rounded text-xs">Annuler</button>
                      <button onClick={() => handleRevoke(sub.userId)} className="bg-red-600 px-2 py-1 rounded text-xs">Révoquer</button>
                    </>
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