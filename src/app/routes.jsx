import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import MainLayout  from "../layouts/MainLayout.jsx";
import AuthLayout  from "../layouts/AuthLayout.jsx";

// Auth pages
import Login          from "../features/auth/pages/Login.jsx";
import Register       from "../features/auth/pages/Register.jsx";

// Game pages
import Home        from "../features/game/pages/Home.jsx";
import GameDetails from "../features/game/pages/GameDetails.jsx";
import GamePage    from "../features/game/pages/GamePage.jsx";
import Leaderboard from "../features/game/pages/Leaderboard.jsx";

// Profile
import ProfilePage from "../features/profile/pages/Profilepage.jsx";

// Billing
import PricingPage from "../features/billing/pages/Pricingpage.jsx";

// Admin
import AdminDashboard from "../features/admin/pages/AdminDashboard.jsx";

// Guard
import ProtectedRoute from "../shared/components/ProtectedRoute.jsx";

export default function AppRoutes() {
  return (
    <Routes>

      {/* ── Auth (sans navbar) ─────────────────────────── */}
      <Route element={<AuthLayout />}>
        <Route path="/login"           element={<Login />} />
        <Route path="/register"        element={<Register />} />
      </Route>

      {/* ── App (avec navbar) ──────────────────────────── */}
      <Route element={<MainLayout />}>
        <Route index                   element={<Home />} />
        <Route path="/games"           element={<Home />} />
        <Route path="/games/:slug"     element={<GameDetails />} />
        <Route path="/play/:slug"      element={
          <ProtectedRoute>
            <GamePage />
          </ProtectedRoute>
        } />
        <Route path="/leaderboard/:gameId" element={<Leaderboard />} />
        <Route path="/pricing"         element={<PricingPage />} />
        <Route path="/profile"         element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
      </Route>

      {/* ── Admin (access restreint aux administrateurs) ───── */}
    <Route path="/admin" element={
        <ProtectedRoute requiredRole="ADMIN">
             <AdminDashboard />
  </ProtectedRoute>
} />

      {/* ── Fallback ───────────────────────────────────── */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}