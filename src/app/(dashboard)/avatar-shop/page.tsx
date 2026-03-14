"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Crown, Coins, CheckCircle2 } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { useAuth } from "@/components/providers/AuthProvider";
import { resolveAvatar } from "@/lib/avatar";

type ShopItem = {
  id: string;
  name: string;
  price: number;
  rarity: string;
};

type ShopData = {
  shopItems: ShopItem[];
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

  const ownedSet = useMemo(
    () => new Set(data?.user.ownedAvatars ?? []),
    [data?.user.ownedAvatars],
  );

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
        await refresh();
      }
    } catch {
      setMessage("Action failed");
    } finally {
      setBusyId(null);
    }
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
            icon={<Coins className="w-4 h-4" />}
            label={`${data.user.coins} Coins`}
          />
        </div>
      </KumiCard>

      {message && (
        <p className="text-sm font-bold text-kumi-muted">{message}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {data.shopItems.map((item) => {
          const owned = ownedSet.has(item.id);
          const equipped = data.user.avatar === item.id;
          const canAfford = data.user.coins >= item.price;
          const avatarSrc = resolveAvatar(item.id);

          return (
            <KumiCard key={item.id} bordered className="space-y-3">
              <div className="flex items-center justify-between">
                <KumiBadge variant="purple" label={item.rarity} />
                <p className="text-sm font-black text-kumi-text">
                  {item.price} coins
                </p>
              </div>

              <div className="rounded-2xl bg-kumi-blue/5 border border-black/8 p-4 flex items-center justify-center min-h-28">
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
                  <div className="w-20 h-20 rounded-full bg-kumi-yellow flex items-center justify-center text-xl font-black">
                    {item.name[0]}
                  </div>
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
                  {canAfford ? "Buy" : "Not enough coins"}
                </KumiButton>
              )}
            </KumiCard>
          );
        })}
      </div>
    </div>
  );
}
