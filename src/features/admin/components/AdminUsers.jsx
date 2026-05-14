import { useEffect, useState } from 'react';
import {
  getUsers, activateUser, suspendUser, unlockUser,
  changeUserRole, deleteUser
} from '../../../shared/services/adminService';
import { Loader } from '../../../shared/components/Loader';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    getUsers()
      .then((res) => setUsers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [refresh]);

  const handleAction = async (action, userId) => {
    try {
      if (action === 'suspend') {
        const reason = prompt('Motif de suspension :');
        if (!reason) return;
        await suspendUser(userId, reason);
      } else if (action === 'activate') await activateUser(userId);
      else if (action === 'unlock') await unlockUser(userId);
      else if (action === 'delete') {
        if (!window.confirm('Supprimer cet utilisateur ?')) return;
        await deleteUser(userId);
      } else if (action === 'changeRole') {
        const role = prompt('Nouveau rôle (USER / PREMIUM / ADMIN) :');
        if (!role) return;
        await changeUserRole(userId, role);
      }
      setRefresh((r) => r + 1);
    } catch (err) {
      alert('Erreur : ' + (err.response?.data?.error || err.message));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Utilisateurs</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b border-gray-800">
              <th className="p-2">Pseudo</th>
              <th className="p-2">Email</th>
              <th className="p-2">Rôle</th>
              <th className="p-2">Statut</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                <td className="p-2">{user.pseudo}</td>
                <td className="p-2 text-gray-400">{user.email}</td>
                <td className="p-2 uppercase">{user.role}</td>
                <td className={`p-2 ${user.status === 'ACTIVE' ? 'text-green-400' : 'text-red-400'}`}>
                  {user.status}
                </td>
                <td className="p-2 flex gap-2 flex-wrap">
                  {user.status !== 'ACTIVE' && (
                    <button onClick={() => handleAction('activate', user.id)}
                      className="text-xs bg-green-600 px-2 py-1 rounded">Activer</button>
                  )}
                  {user.status === 'ACTIVE' && (
                    <button onClick={() => handleAction('suspend', user.id)}
                      className="text-xs bg-yellow-600 px-2 py-1 rounded">Suspendre</button>
                  )}
                  {user.status === 'LOCKED' && (
                    <button onClick={() => handleAction('unlock', user.id)}
                      className="text-xs bg-blue-600 px-2 py-1 rounded">Déverr.</button>
                  )}
                  <button onClick={() => handleAction('changeRole', user.id)}
                    className="text-xs bg-purple-600 px-2 py-1 rounded">Rôle</button>
                  {user.role !== 'ADMIN' && (
                    <button onClick={() => handleAction('delete', user.id)}
                      className="text-xs bg-red-600 px-2 py-1 rounded">Suppr.</button>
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