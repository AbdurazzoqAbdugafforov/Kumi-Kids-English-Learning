"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Crown, CheckCircle2 } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { CurrencyIcon } from "@/frontend/components/ui/CurrencyIcon";
import { useAuth } from "@/frontend/components/providers/AuthProvider";
import { resolveAvatar } from "@/shared/constants/avatar";

type ShopItem = {
  id: string;
  name: string;
  price: number;
  rarity: string;
};

type ShopData = {
  shopItems: ShopItem[];
  featured?: {
    id: string;
    name: string;
    originalPrice: number;
    discountedPrice: number;
    discountPercent: number;
    endsAt: string;
  } | null;
  user: {
    coins: number;
    avatar: string;
    ownedAvatars: string[];
  };
};

export default function AvatarShopPage() {
  const { refresh } = useAuth();
  const [data, setData] = useState<ShopData | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [countdown, setCountdown] = useState<string | null>(null);
  const [showCelebrate, setShowCelebrate] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/avatar-shop");
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.message || "Could not load shop");
        setData(null);
      } else {
        setData(json.data as ShopData);
      }
    } catch {
      setMessage("Could not load shop");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Countdown for featured avatar
  useEffect(() => {
    if (!data?.featured) {
      setCountdown(null);
      return;
    }
    const ends = new Date(data.featured.endsAt).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = ends - now;
      if (diff <= 0) {
        setCountdown("Expired");
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setCountdown(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [data?.featured]);

  const ownedSet = useMemo(
    () => new Set(data?.user.ownedAvatars ?? []),
    [data?.user.ownedAvatars],
  );
  const previewItem = useMemo(
    () => data?.shopItems.find((item) => item.id === previewId) ?? null,
    [data?.shopItems, previewId],
  );

  const letterBadge = (name: string) => {
    const initial = name.trim().charAt(0).toUpperCase() || "A";
    const colors = [
      "from-kumi-yellow/70 to-kumi-yellow/30",
      "from-kumi-blue/60 to-kumi-blue/20",
      "from-kumi-green/60 to-kumi-green/20",
      "from-kumi-coral/60 to-kumi-coral/20",
      "from-kumi-purple/60 to-kumi-purple/20",
    ];
    const palette = colors[name.length % colors.length];
    return (
      <div
        className={`w-20 h-20 rounded-full bg-gradient-to-br ${palette} border-4 border-white shadow-[0_10px_25px_rgba(0,0,0,0.12)] flex items-center justify-center`}
      >
        <span className="text-2xl font-black text-kumi-text drop-shadow-sm">
          {initial}
        </span>
      </div>
    );
  };

  const mutate = async (action: "buy" | "equip", avatarId: string) => {
    setBusyId(avatarId + action);
    setMessage(null);
    try {
      const res = await fetch("/api/avatar-shop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, avatarId }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage(json.message || "Action failed");
      } else {
        setData((prev) =>
          prev
            ? {
                ...prev,
                user: {
                  coins: json.data.user.coins,
                  avatar: json.data.user.avatar,
                  ownedAvatars: json.data.user.ownedAvatars,
                },
              }
            : prev,
        );
        // celebration on successful buy
        if (action === "buy") {
          setShowCelebrate(true);
          setTimeout(() => setShowCelebrate(false), 2200);
        }
        await refresh();
      }
    } catch {
      setMessage("Action failed");
    } finally {
      setBusyId(null);
    }
  };

  // Try-on: show preview modal (non-persistent)
  const handlePreview = (id: string) => {
    setPreviewId(id);
    setShowPreview(true);
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-kumi-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <KumiCard bordered>
        <p className="font-bold text-kumi-muted">
          {message ?? "Shop is unavailable."}
        </p>
      </KumiCard>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <KumiCard
        bordered
        className="bg-gradient-to-r from-kumi-yellow/10 to-kumi-blue/10"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <p className="text-sm font-bold text-kumi-muted">Avatar Shop</p>
            <h1 className="text-3xl font-black text-kumi-text mt-1 inline-flex items-center gap-2">
              <Crown className="w-7 h-7 text-kumi-yellow-dark" />
              Choose Your Style
            </h1>
          </div>
          <KumiBadge
            variant="yellow"
            icon={<CurrencyIcon size={16} />}
            label={`${data.user.coins} Kumi Dollar`}
          />
        </div>
      </KumiCard>

      {message && (
        <p className="text-sm font-bold text-kumi-muted">{message}</p>
      )}

      {data.featured && (
        <KumiCard
          bordered
          className="bg-gradient-to-r from-pink-50 to-yellow-50"
        >
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-kumi-blue/5 border border-black/8 p-4 flex items-center justify-center">
                {resolveAvatar(data.featured.id) ? (
                  <Image
                    src={resolveAvatar(data.featured.id)!}
                    alt={data.featured.name}
                    width={96}
                    height={96}
                    className="rounded-full border-4 border-kumi-yellow"
                    unoptimized
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-kumi-yellow flex items-center justify-center text-xl font-black">
                    {data.featured.name[0]}
                  </div>
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-kumi-muted">Featured</p>
                  <KumiBadge
                    size="sm"
                    variant="yellow"
                    label={`-${data.featured.discountPercent}%`}
                  />
                </div>
                <h2 className="text-2xl font-extrabold text-kumi-text">
                  {data.featured.name}
                </h2>
                <p className="text-sm mt-1">
                  <span className="text-xs line-through text-kumi-muted mr-2">
                    {data.featured.originalPrice} Kumi Dollar
                  </span>
                  <span className="text-lg font-black text-kumi-yellow-dark">
                    {data.featured.discountedPrice} Kumi Dollar
                  </span>
                  <span className="ml-3 text-xs font-bold text-kumi-muted">
                    Limited time
                  </span>
                </p>
                {countdown && (
                  <p className="text-xs font-bold text-kumi-coral mt-1">
                    Ends in {countdown}
                  </p>
                )}
              </div>
            </div>
            <div className="ml-auto">
              {data.user.avatar === data.featured.id ? (
                <KumiButton variant="secondary" disabled>
                  Equipped
                </KumiButton>
              ) : ownedSet.has(data.featured.id) ? (
                <KumiButton
                  variant="secondary"
                  loading={busyId === data.featured.id + "equip"}
                  onClick={() => mutate("equip", data.featured!.id)}
                >
                  Equip
                </KumiButton>
              ) : (
                <KumiButton
                  variant="primary"
                  loading={busyId === data.featured.id + "buy"}
                  disabled={data.user.coins < data.featured.discountedPrice}
                  onClick={() => mutate("buy", data.featured!.id)}
                >
                  {data.user.coins >= data.featured.discountedPrice
                    ? `Buy for ${data.featured.discountedPrice} Kumi Dollar`
                    : "Not enough Kumi Dollar"}
                </KumiButton>
              )}
            </div>
          </div>
        </KumiCard>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {data.shopItems.map((item) => {
          const owned = ownedSet.has(item.id);
          const equipped = data.user.avatar === item.id;
          const featured = data.featured?.id === item.id;
          const effectivePrice = featured
            ? (data.featured?.discountedPrice ?? item.price)
            : item.price;
          const canAfford = data.user.coins >= effectivePrice;
          const avatarSrc = resolveAvatar(item.id);

          return (
            <KumiCard key={item.id} bordered className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <KumiBadge variant="purple" label={item.rarity} />
                  {featured && (
                    <KumiBadge
                      size="sm"
                      variant="yellow"
                      label={`-${data.featured?.discountPercent}%`}
                    />
                  )}
                </div>
                <div className="text-right">
                  {featured ? (
                    <p className="text-sm font-black text-kumi-text">
                      <span className="text-xs line-through text-kumi-muted mr-1">
                        {data.featured?.originalPrice}
                      </span>
                      {data.featured?.discountedPrice} Kumi Dollar
                    </p>
                  ) : (
                    <p className="text-sm font-black text-kumi-text">
                      {item.price} Kumi Dollar
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-kumi-blue/5 via-white to-kumi-yellow/10 border border-black/8 p-4 flex items-center justify-center min-h-28">
                {avatarSrc ? (
                  <Image
                    src={avatarSrc}
                    alt={item.name}
                    width={84}
                    height={84}
                    className="rounded-full border-4 border-kumi-yellow"
                    unoptimized
                  />
                ) : (
                  letterBadge(item.name)
                )}
              </div>

              <div>
                <KumiCardTitle>{item.name}</KumiCardTitle>
                {item.price === 0 ? (
                  <p className="text-xs font-bold text-kumi-green-dark mt-1">
                    Free starter avatar
                  </p>
                ) : (
                  <p className="text-xs font-bold text-kumi-yellow-dark mt-1">
                    Premium avatar
                  </p>
                )}
              </div>

              <div className="space-y-2">
                {equipped ? (
                  <KumiButton
                    variant="success"
                    fullWidth
                    disabled
                    icon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    Equipped
                  </KumiButton>
                ) : owned ? (
                  <KumiButton
                    variant="secondary"
                    fullWidth
                    loading={busyId === item.id + "equip"}
                    onClick={() => mutate("equip", item.id)}
                  >
                    Equip
                  </KumiButton>
                ) : (
                  <KumiButton
                    variant="primary"
                    fullWidth
                    disabled={!canAfford}
                    loading={busyId === item.id + "buy"}
                    onClick={() => mutate("buy", item.id)}
                  >
                    {canAfford ? "Buy" : "Not enough Kumi Dollar"}
                  </KumiButton>
                )}
                <KumiButton
                  variant="outline"
                  fullWidth
                  onClick={() => handlePreview(item.id)}
                >
                  Try On
                </KumiButton>
              </div>
            </KumiCard>
          );
        })}
      </div>

      {showPreview && previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          onClick={() => setShowPreview(false)}
        >
          <div className="w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
            <KumiCard bordered className="space-y-4">
              <div className="flex items-center justify-between">
                <KumiCardTitle>Avatar Preview</KumiCardTitle>
                <button
                  className="text-xs font-bold text-kumi-muted"
                  onClick={() => setShowPreview(false)}
                >
                  Close
                </button>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-kumi-blue/5 via-white to-kumi-yellow/10 border border-black/8 p-6 flex items-center justify-center">
                {resolveAvatar(previewItem.id) ? (
                  <Image
                    src={resolveAvatar(previewItem.id)!}
                    alt={previewItem.name}
                    width={120}
                    height={120}
                    className="rounded-full border-4 border-kumi-yellow"
                    unoptimized
                  />
                ) : (
                  <div className="scale-110">
                    {letterBadge(previewItem.name)}
                  </div>
                )}
              </div>
              <div>
                <p className="font-extrabold text-kumi-text">
                  {previewItem.name}
                </p>
                <p className="text-xs font-bold text-kumi-muted">
                  {previewItem.rarity}
                </p>
              </div>
              <div className="flex gap-2">
                <KumiButton
                  variant="secondary"
                  fullWidth
                  onClick={() => setShowPreview(false)}
                >
                  Close
                </KumiButton>
                {!ownedSet.has(previewItem.id) ? (
                  <KumiButton
                    variant="primary"
                    fullWidth
                    disabled={
                      data.user.coins <
                      (data.featured?.id === previewItem.id
                        ? data.featured.discountedPrice
                        : previewItem.price)
                    }
                    loading={busyId === previewItem.id + "buy"}
                    onClick={() => mutate("buy", previewItem.id)}
                  >
                    {data.user.coins >=
                    (data.featured?.id === previewItem.id
                      ? data.featured.discountedPrice
                      : previewItem.price)
                      ? "Buy"
                      : "Not enough"}
                  </KumiButton>
                ) : data.user.avatar !== previewItem.id ? (
                  <KumiButton
                    variant="secondary"
                    fullWidth
                    loading={busyId === previewItem.id + "equip"}
                    onClick={() => mutate("equip", previewItem.id)}
                  >
                    Equip
                  </KumiButton>
                ) : null}
              </div>
            </KumiCard>
          </div>
        </div>
      )}
    </div>
  );
}
