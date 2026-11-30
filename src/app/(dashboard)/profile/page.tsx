"use client";

import { useState } from "react";
import Image from "next/image";
import {
  User,
  Crown,
  Mail,
  Lock,
  Star,
  Zap,
  Flame,
  BookCheck,
  Pencil,
  X,
  Check,
  ShieldAlert,
  Settings,
  Trophy,
} from "lucide-react";
import { useAuth } from "@/frontend/components/providers/AuthProvider";
import { KumiCard } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { XPBar } from "@/frontend/components/ui/XPBar";
import { cn, xpProgress } from "@/shared/utils/utils";
import { SubscriptionTiers } from "@/frontend/components/dashboard/SubscriptionTiers";
import { frontendConfig } from "@/frontend/config/site";
import {
  FREE_AVATAR_SEEDS,
  PREMIUM_AVATAR_IDS,
  avatarUrl,
  normalizeAvatarValue,
  resolveAvatar,
} from "@/shared/constants/avatar";

export default function ProfileePage() {
  const { user, refresh } = useAuth();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [upgradeError, setUpgradeError] = useState("");
  const [upgradeSuccess, setUpgradeSuccess] = useState("");
  const [learningFocus, setLearningFocus] = useState<string>("none");

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-[#58CC02] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const startEdit = () => {
    setName(user.name);
    setAvatar(normalizeAvatarValue(user.avatar ?? ""));
    setLearningFocus((user as any).learningFocus || "none");
    setError("");
    setSuccess("");
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setError("");
  };

  const resetPasswordFields = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const togglePasswordForm = () => {
    setShowPasswordForm((previous) => !previous);
    setPasswordError("");
    setPasswordSuccess("");
    resetPasswordFields();
  };

  const saveEdit = async () => {
    const trimmedName = name.trim();
    if (trimmedName.length < 2 || trimmedName.length > 50) {
      setError("Name must be 2–50 characters");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          avatar: normalizeAvatarValue(avatar),
          learningFocus,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "Something went wrong");
      } else {
        await refresh();
        setSuccess("Profile updated!");
        setEditing(false);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async () => {
    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill all password fields");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters");
      return;
    }

    if (!/[A-Z]/.test(newPassword)) {
      setPasswordError(
        "New password must contain at least one uppercase letter",
      );
      return;
    }

    if (!/[0-9]/.test(newPassword)) {
      setPasswordError("New password must contain at least one number");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    setPasswordSaving(true);
    try {
      const res = await fetch("/api/profile/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        setPasswordError(json.message ?? "Unable to change password");
      } else {
        setPasswordSuccess("Password changed successfully");
        resetPasswordFields();
        setShowPasswordForm(false);
      }
    } catch {
      setPasswordError("Network error. Please try again.");
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleUpgrade = async (plan: "pro" | "premium") => {
    setIsRedirecting(true);
    setUpgradeError("");
    try {
      const telegramUsername = frontendConfig.supportTelegramUsername;
      const message = encodeURIComponent(
        `Assalomu alaykum, men ${plan.toUpperCase()} plan sotib olmoqchiman.`,
      );
      const telegramUrl = `https://t.me/${telegramUsername}?text=${message}`;
      window.open(telegramUrl, "_blank", "noopener,noreferrer");
    } catch (err: any) {
      setUpgradeError(err.message);
    } finally {
      setIsRedirecting(false);
    }
  };

  const normalizedCurrentAvatar = normalizeAvatarValue(user.avatar ?? "");
  const normalizedDraftAvatar = normalizeAvatarValue(avatar);
  const trimmedDraftName = name.trim();

  const effectivePlan = ((user.plan as "free" | "pro" | "premium") ??
    "free") as "free" | "pro" | "premium";
  const isNameValid =
    trimmedDraftName.length >= 2 && trimmedDraftName.length <= 50;
  const hasChanges =
    trimmedDraftName !== user.name ||
    normalizedDraftAvatar !== normalizedCurrentAvatar ||
    learningFocus !== ((user as any).learningFocus || "none");

  const { current, needed } = xpProgress(user.xp);
  const xpLeft = Math.max(needed - current, 0);
  const previewAvatar =
    resolveAvatar(editing ? normalizedDraftAvatar : normalizedCurrentAvatar) ??
    avatarUrl("Penguin");

  const stats = [
    {
      label: "Total XP",    
      value: user.xp.toLocaleString(),
      icon: Star,
      bg: "bg-[#FFC800]/10",
      border: "border-[#FFC800]/20",
      text: "text-[#FFC800]",
    },
    {
      label: "Level",
      value: user.level,
      icon: Zap,
      bg: "bg-[#1CB0F6]/10",
      border: "border-[#1CB0F6]/20",
      text: "text-[#1CB0F6]",
    },
    {
      label: "Day Streak",
      value: user.streak,
      icon: Flame,
      bg: "bg-[#FF4B4B]/10",
      border: "border-[#FF4B4B]/20",
      text: "text-[#FF4B4B]",
    },
    {
      label: "Tests Done",
      value: user.completed_tests?.length ?? 0,
      icon: BookCheck,
      bg: "bg-[#58CC02]/10",
      border: "border-[#58CC02]/20",
      text: "text-[#58CC02]",
    },
  ];

  return (
    <div className="space-y-6 pb-24 max-w-3xl mx-auto w-full animate-slide-up">
      {/* Header Profile Card */}
      <div className="relative pt-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
          <div className="relative">
            <Image
              src={previewAvatar}
              alt={editing ? trimmedDraftName || user.name : user.name}
              width={110}
              height={110}
              className="rounded-full border-[6px] border-white bg-white shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
              unoptimized
            />
            {effectivePlan !== "free" && (
              <div className="absolute -bottom-2 -right-2 bg-[#FFC800] border-2 border-white rounded-full p-2 shadow-sm text-white">
                <Crown className="w-5 h-5" strokeWidth={3} />
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl border-2 border-[#E5E5E5] pt-20 pb-6 px-6 shadow-sm text-center">
          {editing ? (
            <div className="space-y-4 max-w-md mx-auto text-left mt-2">
              <div>
                <label className="block text-sm font-extrabold text-[#AFAF00] uppercase mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-[#E5E5E5] focus:border-[#1CB0F6] bg-[#F7F7F7] focus:bg-white outline-none font-bold text-[#4B4B4B] transition-colors"
                />
              </div>

              {effectivePlan === "premium" && (
                <div>
                  <label className="block text-sm font-extrabold text-[#CE82FF] uppercase mb-1 flex items-center gap-1">
                    <Trophy className="w-4 h-4" /> My Goal
                  </label>
                  <select
                    value={learningFocus}
                    onChange={(e) => setLearningFocus(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-[#E5E5E5] focus:border-[#CE82FF] bg-[#F7F7F7] focus:bg-white outline-none font-bold text-[#4B4B4B] transition-colors"
                  >
                    <option value="none">General / Balanced</option>
                    <option value="vocabulary">Vocabulary</option>
                    <option value="reading">Reading</option>
                    <option value="listening">Listening</option>
                    <option value="grammar">Grammar</option>
                    <option value="speaking">Speaking</option>
                  </select>
                </div>
              )}

              {/* Avatar image picker */}
              <div>
                <label className="block text-sm font-extrabold text-[#58CC02] uppercase mb-2">
                  Choose Avatar
                </label>

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                  {FREE_AVATAR_SEEDS.map((seed) => (
                    <button
                      key={seed}
                      type="button"
                      onClick={() => setAvatar(seed)}
                      className={cn(
                        "w-12 h-12 rounded-2xl overflow-hidden border-4 transition-transform duration-200 bg-[#F7F7F7]",
                        avatar === seed
                          ? "border-[#1CB0F6] scale-110 shadow-md"
                          : "border-transparent hover:scale-105",
                      )}
                    >
                      <Image
                        src={avatarUrl(seed)}
                        alt={seed}
                        width={48}
                        height={48}
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                {(() => {
                  const ownedPremium = PREMIUM_AVATAR_IDS.filter((id) =>
                    (user.ownedAvatars ?? ["Penguin"]).includes(id),
                  );
                  if (ownedPremium.length)
                    return (
                      <div className="mt-4 pt-4 border-t-2 border-[#E5E5E5]">
                        <p className="text-xs font-extrabold text-[#FFC800] uppercase mb-2">
                          Premium (Owned)
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {ownedPremium.map((seed) => (
                            <button
                              key={seed}
                              type="button"
                              onClick={() => setAvatar(seed)}
                              className={cn(
                                "w-12 h-12 rounded-2xl overflow-hidden border-4 transition-transform duration-200 bg-[#F7F7F7]",
                                avatar === seed
                                  ? "border-[#FFC800] scale-110 shadow-md"
                                  : "border-transparent hover:scale-105",
                              )}
                            >
                              <Image
                                src={avatarUrl(seed)}
                                alt={seed}
                                width={48}
                                height={48}
                                unoptimized
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  return null;
                })()}
              </div>

              {error && (
                <p className="text-[#FF4B4B] font-bold text-sm bg-[#FF4B4B]/10 p-3 rounded-2xl border-2 border-[#FF4B4B]/20">
                  {error}
                </p>
              )}

              <div className="flex gap-2 pt-4">
                <button
                  disabled={!hasChanges || !isNameValid || saving}
                  onClick={saveEdit}
                  className="flex-1 bg-[#58CC02] hover:bg-[#4CA801] text-white font-bold py-3 rounded-2xl shadow-[0_4px_0_#58A700] active:shadow-none active:translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide"
                >
                  {saving ? "Saving..." : "Save Profile"}
                </button>
                <button
                  disabled={saving}
                  onClick={cancelEdit}
                  className="px-6 bg-[#E5E5E5] hover:bg-[#D5D5D5] text-[#AFAF00] font-bold py-3 rounded-2xl shadow-[0_4px_0_#CECECE] active:shadow-none active:translate-y-1 transition-all uppercase tracking-wide"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-black text-[#4B4B4B]">
                {user.name}
              </h2>
              <div className="flex items-center justify-center gap-4 mt-2 mb-6">
                <span className="text-[#AFAF00] font-bold text-sm bg-[#F7F7F7] px-3 py-1 rounded-xl">
                  {user.email}
                </span>
                <span className="text-[#AFAF00] font-bold text-sm bg-[#F7F7F7] px-3 py-1 rounded-xl capitalize">
                  {effectivePlan} Plan
                </span>
              </div>

              <div className="max-w-xs mx-auto">
                <div className="flex items-center justify-between text-sm font-extrabold text-[#AFAF00] mb-2 uppercase px-1">
                  <span>Level {user.level}</span>
                  <span>
                    {current} / {needed} XP
                  </span>
                </div>
                <div className="h-4 bg-[#E5E5E5] rounded-full overflow-hidden relative">
                  <div
                    className="absolute top-0 left-0 h-full bg-[#FFC800] rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${Math.max(5, (current / needed) * 100)}%`,
                    }}
                  >
                    <div className="w-full h-1 bg-white/30 absolute top-0" />
                  </div>
                </div>
                <p className="text-[#AFAF00] font-bold text-xs mt-2 text-center uppercase">
                  {xpLeft} XP TO NEXT LEVEL!
                </p>
              </div>

              <div className="mt-8 pt-6 border-t-2 border-[#E5E5E5] flex justify-center">
                <button
                  onClick={startEdit}
                  className="flex items-center gap-2 bg-white border-2 border-[#E5E5E5] text-[#1CB0F6] font-extrabold uppercase py-3 px-8 rounded-2xl shadow-[0_4px_0_#E5E5E5] active:shadow-none active:translate-y-1 transition-all hover:bg-[#F7F7F7]"
                >
                  <Settings className="w-5 h-5" /> Edit Profile
                </button>
              </div>
              {success && (
                <p className="text-[#58CC02] font-bold text-sm mt-4 bg-[#58CC02]/10 inline-block px-4 py-2 rounded-xl">
                  {success}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {/* Stats grid */}
      <div>
        <h3 className="text-xl font-black text-[#4B4B4B] mb-4 flex items-center gap-2 px-2">
          <Trophy className="w-6 h-6 text-[#FFC800]" /> Statistics
        </h3>
        <div className="grid grid-cols-2 max-[400px]:grid-cols-1 gap-4">
          {stats.map(({ label, value, icon: Icon, bg, border, text }) => (
            <div
              key={label}
              className={`rounded-2xl border-2 ${border} ${bg} p-4 flex items-center gap-4`}
            >
              <Icon className={`w-8 h-8 ${text} fill-current`} />
              <div>
                <p className={`text-2xl font-black ${text} leading-none`}>
                  {value}
                </p>
                <p className="text-sm font-extrabold text-[#AFAF00] uppercase mt-1">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Card */}
      <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-[#4B4B4B] flex items-center gap-2">
            <Crown className="w-6 h-6 text-[#CE82FF]" /> Subscription
          </h3>
          <span
            className={cn(
              "px-4 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider",
              effectivePlan === "premium"
                ? "bg-[#CE82FF]/10 text-[#CE82FF] border-2 border-[#CE82FF]/20"
                : effectivePlan === "pro"
                  ? "bg-[#1CB0F6]/10 text-[#1CB0F6] border-2 border-[#1CB0F6]/20"
                  : "bg-[#E5E5E5] text-[#AFAF00] border-2 border-[#E5E5E5]",
            )}
          >
            {effectivePlan} plan
          </span>
        </div>
        <SubscriptionTiers
          currentPlan={effectivePlan}
          onUpgrade={handleUpgrade}
          loading={isRedirecting}
        />
        {upgradeError && (
          <p className="text-[#FF4B4B] font-bold text-sm mt-4 text-center">
            {upgradeError}
          </p>
        )}
      </div>

      {/* Security */}
      <div className="rounded-3xl border-2 border-[#E5E5E5] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-black text-[#4B4B4B] flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-[#FF4B4B]" /> Security
          </h3>
          <button
            onClick={togglePasswordForm}
            className="text-[#1CB0F6] font-bold text-sm uppercase tracking-wide hover:underline"
          >
            {showPasswordForm ? "Cancel" : "Change Password"}
          </button>
        </div>

        {passwordSuccess && (
          <p className="text-[#58CC02] font-bold text-sm bg-[#58CC02]/10 p-3 rounded-xl border-2 border-[#58CC02]/20 mb-4 max-w-sm">
            {passwordSuccess}
          </p>
        )}

        {showPasswordForm && (
          <div className="space-y-4 max-w-sm">
            <div>
              <label className="block text-sm font-extrabold text-[#AFAF00] uppercase mb-1">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-[#E5E5E5] focus:border-[#1CB0F6] bg-[#F7F7F7] focus:bg-white outline-none font-bold text-[#4B4B4B]"
              />
            </div>

            <div>
              <label className="block text-sm font-extrabold text-[#AFAF00] uppercase mb-1">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-[#E5E5E5] focus:border-[#1CB0F6] bg-[#F7F7F7] focus:bg-white outline-none font-bold text-[#4B4B4B]"
              />
            </div>

            <div>
              <label className="block text-sm font-extrabold text-[#AFAF00] uppercase mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-[#E5E5E5] focus:border-[#1CB0F6] bg-[#F7F7F7] focus:bg-white outline-none font-bold text-[#4B4B4B]"
              />
            </div>

            {passwordError && (
              <p className="text-[#FF4B4B] font-bold text-sm bg-[#FF4B4B]/10 p-3 rounded-xl border-2 border-[#FF4B4B]/20">
                {passwordError}
              </p>
            )}

            <button
              onClick={changePassword}
              disabled={passwordSaving}
              className="w-full bg-[#1CB0F6] hover:bg-[#1899D6] text-white font-bold py-3 rounded-2xl shadow-[0_4px_0_#1899D6] active:shadow-none active:translate-y-1 transition-all disabled:opacity-50 uppercase tracking-wide mt-2"
            >
              {passwordSaving ? "Updating..." : "Update Password"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
