// src/features/profile/pages/ProfilePage.jsx

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../../../shared/hooks/useAuth.js";
import { Loader } from "../../../shared/components/Loader.jsx";

import billingService from "../../../shared/services/billingService.js";
import api from "../../../shared/services/api.js";

import { formatDate } from "../../../shared/utils/helpers.js";

import GamificationStats from "../components/GamificationStats.jsx";

const BACKEND_ORIGIN =
  import.meta.env.VITE_BACKEND_ORIGIN ||
  import.meta.env.VITE_API_ORIGIN ||
  "http://localhost:8080";

function resolveAssetUrl(url) {
  if (!url) return null;

  if (
    url.startsWith("blob:") ||
    url.startsWith("data:") ||
    /^https?:\/\//i.test(url)
  ) {
    return url;
  }

  return `${BACKEND_ORIGIN}${url.startsWith("/") ? "" : "/"}${url}`;
}

export default function ProfilePage() {
  const { user, logout, setUser } = useAuth();

  // ─────────────────────────────────────────
  // Subscription
  // ─────────────────────────────────────────
  const [sub, setSub] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  // ─────────────────────────────────────────
  // Tabs
  // ─────────────────────────────────────────
  const [activeTab, setActiveTab] = useState("profile");

  // ─────────────────────────────────────────
  // Profile Editing
  // ─────────────────────────────────────────
  const [editing, setEditing] = useState(false);

  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");

  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState(null);

  const [removeAvatar, setRemoveAvatar] = useState(false);

  // ─────────────────────────────────────────
  // Password
  // ─────────────────────────────────────────
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState(null);

  // ─────────────────────────────────────────
  // Fullscreen Avatar
  // ─────────────────────────────────────────
  const [fullScreenSrc, setFullScreenSrc] = useState(null);

  // ─────────────────────────────────────────
  // Camera
  // ─────────────────────────────────────────
  const [cameraOpen, setCameraOpen] = useState(false);
  const [stream, setStream] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // ─────────────────────────────────────────
  // Fetch Subscription
  // ─────────────────────────────────────────
  useEffect(() => {
    if (!user?.id) return;

    let mounted = true;

    Promise.all([
      billingService.getByUser(user.id).catch(() => null),
      billingService.getPaymentHistory(user.id).catch(() => []),
    ])
      .then(([s, h]) => {
        if (!mounted) return;
        setSub(s);
        setHistory(h);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [user?.id]);

  // ─────────────────────────────────────────
  // Camera cleanup
  // ─────────────────────────────────────────
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  // ─────────────────────────────────────────
  // Avatar Helpers
  // ─────────────────────────────────────────
  const avatarSrc = () => {
    if (removeAvatar) return null;
    if (avatarPreview) return avatarPreview;
    if (user?.avatarUrl) return resolveAssetUrl(user.avatarUrl);
    return null;
  };

  const openFullScreen = () => {
    const src = avatarSrc();
    if (src) setFullScreenSrc(src);
  };

  // ─────────────────────────────────────────
  // Edit Profile
  // ─────────────────────────────────────────
  const openEdit = () => {
    setPseudo(user?.pseudo || "");
    setEmail(user?.email || "");

    setAvatarFile(null);
    setAvatarPreview(null);
    setRemoveAvatar(false);
    setProfileMessage(null);

    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);

    setAvatarFile(null);
    setAvatarPreview(null);
    setRemoveAvatar(false);
    setProfileMessage(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarFile(file);
    setRemoveAvatar(false);

    const reader = new FileReader();
    reader.onload = (ev) => setAvatarPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  // ─────────────────────────────────────────
  // Camera Functions
  // ─────────────────────────────────────────
  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      setStream(mediaStream);
      setCameraOpen(true);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.play?.().catch(() => {});
        }
      }, 100);
    } catch (err) {
      console.error("Camera error:", err);
      alert("Impossible d'accéder à la caméra.");
    }
  };

  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraOpen(false);
    setStream(null);
  };

  const takePicture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    if (!video.videoWidth || !video.videoHeight) {
      alert("La caméra n'est pas encore prête.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;

        const file = new File([blob], "avatar.png", {
          type: "image/png",
        });

        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(blob));
        setRemoveAvatar(false);

        closeCamera();
      },
      "image/png",
      1
    );
  };

  // ─────────────────────────────────────────
  // Save Profile
  // ─────────────────────────────────────────
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMessage(null);

    try {
      const { data: updated } = await api.put("/profile", {
        pseudo,
        email,
      });

      let newAvatarUrl = updated.avatarUrl;

      if (removeAvatar) {
        await api.delete("/profile/avatar");
        newAvatarUrl = null;
      } else if (avatarFile) {
        const formData = new FormData();
        formData.append("file", avatarFile);

        const { data: avatarData } = await api.post(
          "/profile/upload-avatar",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        newAvatarUrl = avatarData.avatarUrl;
      }

      setUser({
        ...user,
        pseudo: updated.pseudo,
        email: updated.email,
        avatarUrl: newAvatarUrl,
      });

      setProfileMessage({
        type: "success",
        text: "Profil mis à jour avec succès !",
      });

      setEditing(false);
      setRemoveAvatar(false);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Erreur lors de la mise à jour.";

      setProfileMessage({ type: "error", text: msg });
      console.error("Save profile error:", err);
    } finally {
      setSavingProfile(false);
    }
  };

  // ─────────────────────────────────────────
  // Change Password
  // ─────────────────────────────────────────
  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setPasswordMessage({
        type: "error",
        text: "Les mots de passe ne correspondent pas.",
      });
      return;
    }

    setSavingPassword(true);
    setPasswordMessage(null);

    try {
      await api.put("/profile/change-password", {
        oldPassword,
        newPassword,
      });

      setPasswordMessage({
        type: "success",
        text: "Mot de passe modifié avec succès !",
      });

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowPasswordForm(false);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Erreur lors du changement.";

      setPasswordMessage({
        type: "error",
        text: msg,
      });
    } finally {
      setSavingPassword(false);
    }
  };

  // ─────────────────────────────────────────
  // Cancel Subscription
  // ─────────────────────────────────────────
  const handleCancel = async () => {
    if (!confirm("Confirmer l'annulation ?")) return;

    setCancelling(true);

    try {
      const updated = await billingService.cancel(user.id, "Cancelled by user");
      setSub(updated);
    } catch {
      alert("Erreur lors de l'annulation.");
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const currentAvatarSrc = avatarSrc();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* HEADER */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center gap-5">
        <div
          onClick={openFullScreen}
          className={`relative w-16 h-16 rounded-full overflow-hidden bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white ${
            currentAvatarSrc ? "cursor-pointer hover:ring-2 ring-indigo-400" : ""
          }`}
        >
          {currentAvatarSrc ? (
            <img
              src={currentAvatarSrc}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            user?.pseudo?.[0]?.toUpperCase() ?? "U"
          )}
        </div>

        <div className="flex-1">
          <h1 className="text-xl font-bold text-white">{user?.pseudo}</h1>
          <p className="text-sm text-gray-500">{user?.role}</p>

          {sub?.active && (
            <span className="inline-block mt-1 bg-yellow-500/20 text-yellow-400 text-xs font-semibold px-2 py-0.5 rounded-full border border-yellow-500/30">
              ⭐ PREMIUM
            </span>
          )}
        </div>

        <button
          onClick={logout}
          className="text-xs text-gray-500 hover:text-red-400 transition-colors"
        >
          Déconnexion
        </button>
      </div>

      {/* TABS */}
      <div className="flex gap-2">
        {[
          { key: "profile", label: "👤 Profil & Abonnement" },
          { key: "gamification", label: "⚡ Progression & Badges" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === tab.key
                ? "bg-indigo-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PROFILE TAB */}
      {activeTab === "profile" && (
        <div className="space-y-4">
          {/* PERSONAL INFO */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white">
                👤 Informations personnelles
              </h2>

              {!editing && (
                <button
                  onClick={openEdit}
                  className="text-xs text-indigo-400 hover:text-indigo-300"
                >
                  Modifier
                </button>
              )}
            </div>

            {!editing ? (
              <div className="space-y-3">
                {[
                  ["Pseudo", user?.pseudo],
                  ["Email", user?.email],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{label}</span>
                    <span className="text-sm text-white">{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                {/* AVATAR */}
                <div>
                  <label className="block text-xs text-gray-400 mb-2">
                    Photo de profil
                  </label>

                  <div className="flex items-center gap-4">
                    <div
                      onClick={openFullScreen}
                      className={`w-14 h-14 rounded-full overflow-hidden bg-gray-800 flex items-center justify-center ${
                        currentAvatarSrc ? "cursor-pointer hover:ring-2 ring-indigo-400" : ""
                      }`}
                    >
                      {currentAvatarSrc ? (
                        <img
                          src={currentAvatarSrc}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xl font-bold text-gray-500">
                          {user?.pseudo?.[0]?.toUpperCase() ?? "U"}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex gap-2 flex-wrap">
                        {/* CAMERA */}
                        <button
                          type="button"
                          onClick={openCamera}
                          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                        >
                          📸 Take a picture
                        </button>

                        {/* UPLOAD */}
                        <label className="cursor-pointer bg-gray-700 hover:bg-gray-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* REMOVE */}
                      {user?.avatarUrl && !removeAvatar && (
                        <button
                          type="button"
                          onClick={() => {
                            setRemoveAvatar(true);
                            setAvatarPreview(null);
                            setAvatarFile(null);
                          }}
                          className="text-xs text-red-400 hover:text-red-300 text-left"
                        >
                          🗑 Supprimer la photo
                        </button>
                      )}

                      {removeAvatar && (
                        <p className="text-xs text-yellow-400">
                          La photo sera supprimée à la sauvegarde.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* PSEUDO */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Pseudo
                  </label>

                  <input
                    type="text"
                    value={pseudo}
                    onChange={(e) => setPseudo(e.target.value)}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Email
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* MESSAGE */}
                {profileMessage && (
                  <p
                    className={`text-xs px-3 py-2 rounded-lg ${
                      profileMessage.type === "success"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {profileMessage.text}
                  </p>
                )}

                {/* BUTTONS */}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
                  >
                    {savingProfile ? "Enregistrement..." : "Enregistrer"}
                  </button>

                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* PASSWORD */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white">🔒 Mot de passe</h2>

              {!showPasswordForm && (
                <button
                  onClick={() => {
                    setShowPasswordForm(true);
                    setPasswordMessage(null);
                  }}
                  className="text-xs text-indigo-400 hover:text-indigo-300"
                >
                  Changer
                </button>
              )}
            </div>

            {showPasswordForm && (
              <form onSubmit={handleChangePassword} className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Ancien mot de passe
                  </label>
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Confirmer le nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {passwordMessage && (
                  <p
                    className={`text-xs px-3 py-2 rounded-lg ${
                      passwordMessage.type === "success"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {passwordMessage.text}
                  </p>
                )}

                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={savingPassword}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-50"
                  >
                    {savingPassword
                      ? "Enregistrement..."
                      : "Changer le mot de passe"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPasswordForm(false)}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* SUBSCRIPTION */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold text-white">💳 Abonnement</h2>

            {!sub ? (
              <div className="text-center py-6 space-y-3">
                <p className="text-gray-500 text-sm">Aucun abonnement actif.</p>
                <Link
                  to="/pricing"
                  className="inline-block bg-yellow-500 text-black font-semibold px-5 py-2 rounded-xl text-sm hover:bg-yellow-400 transition-colors"
                >
                  ⭐ Passer Premium
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  ["Statut", sub.status, null],
                  ["Plan", sub.plan, null],
                  ["Expire le", formatDate(sub.endDate), null],
                  ["Jours restants", `${sub.daysRemaining}j`, "text-indigo-400 font-bold"],
                ].map(([label, value, extra]) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{label}</span>
                    <span className={`text-sm text-white ${extra ?? ""}`}>
                      {value}
                    </span>
                  </div>
                ))}

                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{
                      width: `${Math.min(
                        100,
                        (sub.daysRemaining / (sub.plan === "MONTHLY" ? 30 : 365)) *
                          100
                      )}%`,
                    }}
                  />
                </div>

                {sub.active && sub.status !== "CANCELLED" && (
                  <button
                    onClick={handleCancel}
                    disabled={cancelling}
                    className="w-full mt-2 border border-red-800 text-red-400 hover:bg-red-900/20 py-2 rounded-xl text-sm transition-colors disabled:opacity-50"
                  >
                    {cancelling ? "Annulation..." : "Résilier l'abonnement"}
                  </button>
                )}

                {sub.status === "CANCELLED" && (
                  <p className="text-xs text-yellow-500/80 text-center">
                    Annulé · accès maintenu jusqu'au {formatDate(sub.endDate)}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* PAYMENT HISTORY */}
          {history.length > 0 && (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
              <h2 className="font-semibold text-white">🧾 Historique des paiements</h2>

              {history.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0"
                >
                  <div>
                    <div className="text-sm text-white">
                      {tx.amount} {tx.currency}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatDate(tx.createdAt)}
                    </div>
                  </div>

                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      tx.status === "PAID"
                        ? "bg-green-500/20 text-green-400"
                        : tx.status === "PENDING"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : tx.status === "REFUNDED"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {tx.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* GAMIFICATION TAB */}
      {activeTab === "gamification" && user?.id && (
        <GamificationStats userId={user.id} />
      )}

      {/* CAMERA MODAL */}
      {cameraOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 w-full max-w-md space-y-4">
            <h2 className="text-white font-semibold text-lg">📸 Camera</h2>

            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full rounded-xl bg-black"
            />

            <canvas ref={canvasRef} className="hidden" />

            <div className="flex gap-2">
              <button
                type="button"
                onClick={takePicture}
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-xl font-semibold transition-colors"
              >
                Capture
              </button>

              <button
                type="button"
                onClick={closeCamera}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-xl font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN AVATAR */}
      {fullScreenSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setFullScreenSrc(null)}
        >
          <div
            className="relative max-w-lg w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setFullScreenSrc(null)}
              className="absolute top-3 right-3 bg-gray-800 hover:bg-gray-700 text-white rounded-full w-8 h-8 flex items-center justify-center z-10"
            >
              ✕
            </button>

            <img
              src={fullScreenSrc}
              alt="Avatar"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}