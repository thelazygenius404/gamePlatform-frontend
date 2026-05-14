import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../shared/hooks/useAuth.js';
import AdminStats from '../components/AdminStats';
import AdminUsers from '../components/AdminUsers';
import AdminGames from '../components/AdminGames';
import AdminSubscriptions from '../components/AdminSubscriptions';
import AdminCategories from '../components/AdminCategories';

const TABS = [
  { key: 'stats',         label: '📊 Statistiques' },
  { key: 'users',         label: '👤 Utilisateurs' },
  { key: 'games',         label: '🎮 Jeux' },
  { key: 'subscriptions', label: '💳 Abonnements' },
  { key: 'categories',    label: '🏷️ Catégories' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('stats');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'stats':         return <AdminStats />;
      case 'users':         return <AdminUsers />;
      case 'games':         return <AdminGames />;
      case 'subscriptions': return <AdminSubscriptions />;
      case 'categories':    return <AdminCategories />;
      default:              return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">🛡️ Administration</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Déconnexion
        </button>
      </div>

      {/* Onglets */}
      <div className="flex gap-2 mb-8 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenu */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        {renderContent()}
      </div>
    </div>
  );
}