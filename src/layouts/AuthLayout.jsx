// .jsx
import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-4">
      <Link to="/" className="flex items-center gap-2 font-bold text-2xl text-white mb-8">
        <span className="text-3xl">🎮</span>
        <span className="text-indigo-400">Game</span>Zone
      </Link>
      <Outlet />
    </div>
  );
}