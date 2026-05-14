import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import api from "../services/api.js";
import gamificationService from "../services/gamificationService.js";
import ThemeToggle from "./ThemeToggle.jsx";
import logo from "../../assets/images/Logo.png";

export default function Navbar() {
  const { user, isLoggedIn, isPremium, isAdmin, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [unread, setUnread] = useState(0);

  // ─────────────────────────────
  // Normalize Avatar URL
  // ─────────────────────────────
  const getAvatarUrl = (url) => {
    if (!url) return null;

    if (url.startsWith("http")) {
      return url;
    }

    return `http://localhost:8080${url}`;
  };

  const avatarUrl = getAvatarUrl(user?.avatarUrl);

  // ─────────────────────────────
  // Notifications
  // ─────────────────────────────
  useEffect(() => {
    if (!user?.id) {
      setUnread(0);
      return;
    }

    const fetchNotifs = () => {
      gamificationService
        .getNotifications(user.id)
        .then((n) => setUnread(n.length))
        .catch(() => {});
    };

    fetchNotifs();

    const interval = setInterval(fetchNotifs, 30000);

    return () => clearInterval(interval);
  }, [user?.id]);

  // ─────────────────────────────
  // Logout
  // ─────────────────────────────
  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}

    logout();
    navigate("/login");
  };

  // ─────────────────────────────
  // Bell Click
  // ─────────────────────────────
  const handleBellClick = async () => {
    try {
      if (user?.id) {
        await gamificationService.markAllRead(user.id);
        setUnread(0);
      }
    } catch {}

    // REDIRECT TO PROFILE PAGE
    navigate("/profile");
  };

  // ─────────────────────────────
  // Navigation Links
  // ─────────────────────────────
  const navLinks = [
    {
      to: "/games",
      label: "Catalogue",
      icon: "🎮",
    },
    {
      to: "/pricing",
      label: "Premium",
      icon: "⭐",
    },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <img
              src={logo}
              alt="GameZone Logo"
              className="w-10 h-10 relative z-10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
            />
          </div>

          <span className="font-black text-xl tracking-tighter text-white">
            <span className="text-indigo-400">
              GAME
            </span>
            ZONE
          </span>
        </Link>

        {/* NAVIGATION */}
        <div className="hidden md:flex items-center gap-1 text-sm">
          {navLinks.map(({ to, label, icon }) => {
            const isActive = location.pathname.startsWith(to);

            return (
              <Link
                key={to}
                to={to}
                className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? "text-white bg-indigo-600/30"
                    : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                }`}
              >
                <span>{icon}</span>

                <span>{label}</span>

                {isActive && (
                  <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-6 h-0.5 bg-indigo-400 rounded-full" />
                )}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              to="/admin"
              className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                location.pathname.startsWith("/admin")
                  ? "text-pink-200 bg-pink-600/30"
                  : "text-pink-500 hover:bg-pink-600/10 border border-pink-500/20"
              }`}
            >
              <span>🛡️</span>

              <span>Admin</span>
            </Link>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          <ThemeToggle />

          {isLoggedIn ? (
            <>
              {isPremium && (
                <span className="hidden md:block bg-yellow-500/20 text-yellow-400 text-[10px] font-black px-2 py-0.5 rounded border border-yellow-500/30">
                  PREMIUM
                </span>
              )}

              {/* NOTIFICATION BELL */}
              <button
                onClick={handleBellClick}
                className="relative p-2 text-gray-400 hover:text-white transition-colors"
              >
                <span>🔔</span>

                {unread > 0 && (
                  <span className="absolute top-1 right-1 bg-red-500 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse text-white">
                    {unread > 9 ? "9+" : unread}
                  </span>
                )}
              </button>

              {/* PROFILE AVATAR */}
              <Link
                to="/profile"
                className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-lg hover:scale-105 transition-transform relative group"
              >
                {avatarUrl ? (
                  <>
                    <img
                      src={avatarUrl}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 text-lg transition-opacity">
                        🔍
                      </span>
                    </div>
                  </>
                ) : (
                  user?.pseudo?.[0]?.toUpperCase() ?? "U"
                )}
              </Link>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="text-xs text-gray-500 hover:text-red-400 transition-colors"
              >
                <span className="hidden sm:inline">
                  Déconnexion
                </span>

                <span className="sm:hidden">
                  🚪
                </span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-sm text-gray-400 hover:text-white px-3"
              >
                Connexion
              </Link>

              <Link
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg font-bold shadow-lg shadow-indigo-600/20"
              >
                S'inscrire
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}