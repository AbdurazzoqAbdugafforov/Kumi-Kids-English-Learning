"use client";

import { useCallback, useEffect, useState } from "react";
import { Save, RefreshCw } from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import type { AdminShopItem, AdminShopPromo } from "./types";

export function ShopTab() {
  const [items, setItems] = useState<AdminShopItem[]>([]);
  const [promo, setPromo] = useState<AdminShopPromo>({
    featuredId: "",
    discountPercent: 25,
    endsAt: "",
    isActive: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const loadShop = useCallback(async () => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/avatar-shop");
      const json = await res.json();
      if (!res.ok) {
        setMsg(json.message ?? "Failed to load shop promo");
        return;
      }
      const shopItems = (json.data?.items ?? []) as AdminShopItem[];
      setItems(shopItems);
      if (json.data?.promo) {
        setPromo(json.data.promo);
      } else if (shopItems[0]) {
        setPromo((prev) => ({ ...prev, featuredId: shopItems[0].id }));
      }
    } catch {
      setMsg("Network error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadShop();
  }, [loadShop]);

  const handleSave = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/avatar-shop", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(promo),
      });
      const json = await res.json();
      setMsg(res.ok ? "✅ Promo updated" : (json.message ?? "Save failed"));
      if (res.ok) await loadShop();
    } catch {
      setMsg("Network error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <KumiCard padding="md">
        <p className="text-sm font-bold text-kumi-muted">Loading shop...</p>
      </KumiCard>
    );
  }

  return (
    <KumiCard padding="md" bordered className="space-y-4">
      <div className="flex items-center justify-between">
        <KumiCardTitle>Avatar Shop Featured Promo</KumiCardTitle>
        <KumiButton variant="outline" size="sm" onClick={loadShop}>
          <RefreshCw className="w-4 h-4 mr-1" /> Refresh
        </KumiButton>
      </div>

      {msg && <p className="text-sm font-bold text-kumi-blue">{msg}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          value={promo.featuredId}
          onChange={(e) => setPromo({ ...promo, featuredId: e.target.value })}
          className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
        >
          {items.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.price} KD)
            </option>
          ))}
        </select>

        <input
          type="number"
          min={0}
          max={95}
          value={promo.discountPercent}
          onChange={(e) =>
            setPromo({ ...promo, discountPercent: Number(e.target.value) })
          }
          placeholder="Discount %"
          className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
        />

        <input
          type="datetime-local"
          value={promo.endsAt}
          onChange={(e) => setPromo({ ...promo, endsAt: e.target.value })}
          className="px-4 py-2.5 rounded-2xl border-2 border-black/10 font-bold"
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 font-bold text-sm">
          <input
            type="checkbox"
            checked={promo.isActive}
            onChange={(e) => setPromo({ ...promo, isActive: e.target.checked })}
          />
          Promo Active
        </label>
        <KumiButton loading={saving} onClick={handleSave}>
          <Save className="w-4 h-4 mr-1" /> Save Promo
        </KumiButton>
      </div>
    </KumiCard>
  );
}
