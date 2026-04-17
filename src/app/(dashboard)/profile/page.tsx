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
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";
import { KumiCard } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { XPBar } from "@/components/ui/XPBar";
import { cn, xpProgress } from "@/lib/utils";
import { SubscriptionTiers } from "@/components/dashboard/SubscriptionTiers";
import {
  FREE_AVATAR_SEEDS,
  PREMIUM_AVATAR_IDS,
  avatarUrl,
  normalizeAvatarValue,
  resolveAvatar,
} from "@/lib/avatar";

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
        <div className="w-16 h-16 border-4 border-kumi-yellow border-t-transparent rounded-full animate-spin" />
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
        setSuccess("Profilee updated!");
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
      const telegramUsername = "Abu_1232";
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
    avatarUrl((editing ? trimmedDraftName : user.name) || user.name);

  const stats = [
    {
      label: "Total XP",
      value: user.xp.toLocaleString(),
      icon: Star,
      variant: "yellow" as const,
      iconClass: "text-kumi-yellow fill-kumi-yellow",
    },
    {
      label: "Level",
      value: user.level,
      icon: Zap,
      variant: "blue" as const,
      iconClass: "text-kumi-blue",
    },
    {
      label: "Day Streak",
      value: user.streak,
      icon: Flame,
      variant: "coral" as const,
      iconClass: "text-kumi-coral",
    },
    {
      label: "Tests Done",
      value: user.completed_tests?.length ?? 0,
      icon: BookCheck,
      variant: "green" as const,
      iconClass: "text-kumi-green",
    },
  ];

  return (
    <div className="space-y-8 animate-slide-up max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-kumi-text">My Profilee</h1>
        <p className="text-kumi-muted font-semibold mt-1">
          Your account info and progress stats
        </p>
      </div>

      {/* Avatar + Identity card */}
      <KumiCard
        bordered
        className="flex flex-col sm:flex-row items-center sm:items-start gap-6"
      >
        {/* Avatar */}
        <div className="flex-shrink-0">
          <Image
            src={previewAvatar}
            alt={editing ? trimmedDraftName || user.name : user.name}
            width={96}
            height={96}
            className="rounded-full border-4 border-kumi-yellow shadow-kumi bg-white"
            unoptimized
          />
        </div>

        {/* Info */}
        <div className="flex-1 w-full space-y-3">
          {editing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-kumi-muted mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  className="w-full px-4 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-yellow outline-none font-semibold text-kumi-text bg-kumi-bg"
                />
                <p className="text-xs text-kumi-muted font-semibold mt-1">
                  {Math.max(50 - name.length, 0)} characters left
                </p>
              </div>

              {effectivePlan === "premium" && (
                <div>
                  <label className="block text-sm font-bold text-kumi-muted mb-1 text-purple-600 flex items-center gap-1">
                    <Crown className="w-4 h-4" /> My Learning Focus
                  </label>
                  <select
                    value={learningFocus}
                    onChange={(e) => setLearningFocus(e.target.value)}
                    className="w-full px-4 py-2 rounded-2xl border-2 border-purple-200 focus:border-purple-500 outline-none font-extrabold text-purple-900 bg-purple-50"
                  >
                    <option value="none">General / Balanced</option>
                    <option value="vocabulary">Vocabulary</option>
                    <option value="reading">Reading</option>
                    <option value="listening">Listening</option>
                    <option value="grammar">Grammar</option>
                    <option value="speaking">Speaking</option>
                  </select>
                  <p className="text-xs text-purple-600/70 font-semibold mt-1">
                    Our system will emphasize this skill more in your practice
                    sessions.
                  </p>
                </div>
              )}

              {/* Avatar image picker */}
              <div>
                <label className="block text-sm font-bold text-kumi-muted mb-2">
                  Choose your character 🎉
                </label>

                {/* Free avatars */}
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {FREE_AVATAR_SEEDS.map((seed) => (
                    <button
                      key={seed}
                      type="button"
                      onClick={() => setAvatar(seed)}
                      className={cn(
                        "w-12 h-12 rounded-2xl overflow-hidden border-4 transition-all duration-100 bg-white",
                        avatar === seed
                          ? "border-kumi-yellow scale-110 shadow-kumi-sm"
                          : "border-transparent hover:scale-105 hover:border-kumi-yellow/50",
                      )}
                      title={seed}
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

                {/* Owned premium avatars */}
                {(() => {
                  const ownedPremium = PREMIUM_AVATAR_IDS.filter((id) =>
                    (user.ownedAvatars ?? ["Penguin"]).includes(id),
                  );
                  if (!ownedPremium.length) return null;
                  return (
                    <div className="mt-3">
                      <p className="text-xs font-extrabold text-kumi-yellow-dark mb-2">
                        👑 Premium (owned)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {ownedPremium.map((seed) => (
                          <button
                            key={seed}
                            type="button"
                            onClick={() => setAvatar(seed)}
                            className={cn(
                              "w-12 h-12 rounded-2xl overflow-hidden border-4 transition-all duration-100 bg-white relative",
                              avatar === seed
                                ? "border-kumi-yellow scale-110 shadow-kumi-sm"
                                : "border-kumi-yellow/60 hover:scale-105 hover:border-kumi-yellow",
                            )}
                            title={seed}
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
                })()}

                {/* Locked premium teaser */}
                {(() => {
                  const lockedPremium = PREMIUM_AVATAR_IDS.filter(
                    (id) => !(user.ownedAvatars ?? ["Penguin"]).includes(id),
                  );
                  if (!lockedPremium.length) return null;
                  return (
                    <div className="mt-3">
                      <p className="text-xs font-extrabold text-kumi-muted mb-2">
                        🔒 Locked — buy from Avatar Shop
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {lockedPremium.map((seed) => (
                          <div
                            key={seed}
                            className="w-12 h-12 rounded-2xl overflow-hidden border-4 border-dashed border-black/15 bg-black/5 relative flex items-center justify-center"
                            title={`${seed} — buy in shop`}
                          >
                            <Image
                              src={avatarUrl(seed)}
                              alt={seed}
                              width={48}
                              height={48}
                              unoptimized
                              className="w-full h-full object-cover opacity-30"
                            />
                            <span className="absolute text-base">🔒</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
              {error && (
                <p className="text-kumi-coral font-bold text-sm">{error}</p>
              )}
              {!isNameValid && (
                <p className="text-kumi-coral font-bold text-sm">
                  Name must be 2–50 characters
                </p>
              )}
              <div className="flex gap-2 pt-1">
                <KumiButton
                  variant="success"
                  size="sm"
                  loading={saving}
                  disabled={!hasChanges || !isNameValid}
                  onClick={saveEdit}
                  icon={<Check className="w-4 h-4" />}
                >
                  Save
                </KumiButton>
                <KumiButton
                  variant="ghost"
                  size="sm"
                  onClick={cancelEdit}
                  disabled={saving}
                  icon={<X className="w-4 h-4" />}
                >
                  Cancel
                </KumiButton>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-kumi-text">
                  {user.name}
                </h2>
                <KumiButton
                  variant="outline"
                  size="sm"
                  onClick={startEdit}
                  icon={<Pencil className="w-3.5 h-3.5" />}
                >
                  Edit
                </KumiButton>
              </div>

              <div className="flex items-center gap-2 text-kumi-muted font-semibold text-sm">
                <Mail className="w-4 h-4" />
                {user.email}
              </div>

              <div className="flex items-center gap-2 text-kumi-muted font-semibold text-sm">
                <User className="w-4 h-4" />
                <span className="capitalize">{user.role}</span>
              </div>

              <div className="flex items-center gap-2 text-kumi-muted font-semibold text-sm">
                <Crown
                  className={`w-4 h-4 ${effectivePlan === "pro" ? "text-kumi-yellow fill-kumi-yellow" : ""}`}
                />
                <span className="capitalize">{effectivePlan} Plan</span>
              </div>

              {success && (
                <p className="text-kumi-green font-bold text-sm">{success}</p>
              )}
            </div>
          )}

          {/* XP Bar */}
          <div className="pt-2">
            <XPBar xp={user.xp} level={user.level} />
            <p className="text-xs text-kumi-muted font-semibold mt-1">
              {current} / {needed} XP this level · {xpLeft} XP to next level
            </p>
          </div>
        </div>
      </KumiCard>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, variant, iconClass }) => (
          <KumiCard
            key={label}
            variant={variant}
            bordered
            padding="sm"
            className="flex flex-col items-center text-center gap-1"
          >
            <Icon className={`w-7 h-7 ${iconClass}`} />
            <p className="text-2xl font-black text-kumi-text">{value}</p>
            <p className="text-xs font-bold text-kumi-muted">{label}</p>
          </KumiCard>
        ))}
      </div>

      <KumiCard bordered className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h3 className="text-xl font-black text-kumi-text">
              My Subscription
            </h3>
            <p className="text-sm text-kumi-muted font-semibold">
              Each plan card shows only features available for that plan.
            </p>
          </div>
          <span
            className={cn(
              "px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide",
              effectivePlan === "premium"
                ? "bg-kumi-yellow/20 text-kumi-yellow-dark"
                : effectivePlan === "pro"
                  ? "bg-kumi-blue/15 text-kumi-blue-dark"
                  : "bg-black/5 text-kumi-muted",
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
          <p className="text-kumi-coral font-bold text-sm pt-2">
            {upgradeError}
          </p>
        )}
      </KumiCard>

      <KumiCard bordered className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h3 className="text-xl font-black text-kumi-text">Security</h3>
            <p className="text-sm text-kumi-muted font-semibold">
              Change your account password
            </p>
          </div>
          <KumiButton
            variant={showPasswordForm ? "ghost" : "outline"}
            size="sm"
            onClick={togglePasswordForm}
            icon={<Lock className="w-4 h-4" />}
          >
            {showPasswordForm ? "Cancel" : "Change Password"}
          </KumiButton>
        </div>

        {showPasswordForm && (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-bold text-kumi-muted mb-1">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-yellow outline-none font-semibold text-kumi-text bg-kumi-bg"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-kumi-muted mb-1">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-yellow outline-none font-semibold text-kumi-text bg-kumi-bg"
              />
              <p className="text-xs text-kumi-muted font-semibold mt-1">
                Minimum 8 characters, 1 uppercase, 1 number
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold text-kumi-muted mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-2xl border-2 border-black/10 focus:border-kumi-yellow outline-none font-semibold text-kumi-text bg-kumi-bg"
              />
            </div>

            {passwordError && (
              <p className="text-kumi-coral font-bold text-sm">
                {passwordError}
              </p>
            )}

            <div className="flex gap-2 pt-1">
              <KumiButton
                variant="success"
                size="sm"
                loading={passwordSaving}
                onClick={changePassword}
                icon={<Check className="w-4 h-4" />}
              >
                Update Password
              </KumiButton>
              <KumiButton
                variant="ghost"
                size="sm"
                onClick={togglePasswordForm}
                disabled={passwordSaving}
                icon={<X className="w-4 h-4" />}
              >
                Cancel
              </KumiButton>
            </div>
          </div>
        )}

        {passwordSuccess && (
          <p className="text-kumi-green font-bold text-sm">{passwordSuccess}</p>
        )}
      </KumiCard>
    </div>
  );
}
