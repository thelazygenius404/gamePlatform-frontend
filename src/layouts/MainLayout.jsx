import { Outlet } from "react-router-dom";
import Navbar from "../shared/components/Navbar.jsx";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <main className="pt-16 max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}