// src/features/auth/pages/Register.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "../../../shared/hooks/useAuth.js";
import api from "../../../shared/services/api.js";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    pseudo: "",
    password: "",
    confirm: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setUser, setToken } = useAuth();

  const navigate = useNavigate();

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const email = form.email.trim();
    const pseudo = form.pseudo.trim();

    // EMAIL
    if (!email) {
      setError("Veuillez entrer un email.");
      return;
    }

    // PSEUDO
    if (pseudo.length < 3) {
      setError(
        "Le pseudo doit contenir au moins 3 caractères."
      );
      return;
    }

    if (pseudo.length > 20) {
      setError(
        "Le pseudo ne doit pas dépasser 20 caractères."
      );
      return;
    }

    // PASSWORD RULES
    if (!passwordRegex.test(form.password)) {
      setError(
        "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre."
      );
      return;
    }

    // CONFIRM PASSWORD
    if (form.password !== form.confirm) {
      setError(
        "Les mots de passe ne correspondent pas."
      );
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post(
        "/auth/register",
        {
          email,
          pseudo,
          password: form.password,
        }
      );

      setToken(data.token);

      setUser({
        id: data.userId,
        pseudo: data.pseudo,
        role: data.role,
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de l'inscription."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-white mb-1">
          Créer un compte
        </h1>

        <p className="text-sm text-gray-500 mb-6">
          Rejoins la plateforme GameZone
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
          autoComplete="on"
        >
          {/* EMAIL */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Email
            </label>

            <input
              type="email"
              required
              autoComplete="email"
              maxLength={120}
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              placeholder="vous@exemple.com"
            />
          </div>

          {/* PSEUDO */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Pseudo
            </label>

            <input
              type="text"
              required
              minLength={3}
              maxLength={20}
              autoComplete="username"
              value={form.pseudo}
              onChange={(e) =>
                setForm({
                  ...form,
                  pseudo: e.target.value,
                })
              }
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              placeholder="MonPseudo"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Mot de passe
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$"
                title="Minimum 8 caractères, avec une majuscule, une minuscule et un chiffre."
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 pr-10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="Minimum 8 caractères"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                aria-label={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-1">
              8 caractères minimum, avec une
              majuscule, une minuscule et un
              chiffre.
            </p>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Confirmer le mot de passe
            </label>

            <div className="relative">
              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                required
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                value={form.confirm}
                onChange={(e) =>
                  setForm({
                    ...form,
                    confirm: e.target.value,
                  })
                }
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 pr-10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                placeholder="••••••••"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                aria-label={
                  showConfirmPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-sm text-red-400 bg-red-900/20 border border-red-800 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg transition-colors"
          >
            {loading
              ? "Création..."
              : "Créer mon compte"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Déjà un compte ?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}