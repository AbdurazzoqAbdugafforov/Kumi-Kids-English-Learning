"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Gift, Sparkles, Trophy } from "lucide-react";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";

type PrizeType = "currency" | "item" | "mixed";
type ClawPhase = "idle" | "aiming" | "dropping" | "lifting";

interface RewardPayload {
  xp: number;
  coins: number;
  source: "lucky-machine";
}

interface SpendPayload {
  coins: number;
  source: "lucky-machine-spin";
}

interface LuckyMachineProps {
  onReward?: (reward: RewardPayload) => void;
  availableCoins?: number;
  onSpendCoins?: (spend: SpendPayload) => boolean;
}

interface Prize {
  id: string;
  emoji: string;
  title: string;
  description: string;
  type: PrizeType;
  xp: number;
  coins: number;
  itemName?: string;
  weight: number;
  catchRate: number;
  colorClass: string;
}

interface MachineSlot {
  id: string;
  prize: Prize;
}

const FREE_SPIN_KEY = "kumi-lucky-free-spin-date";
const SPIN_COST = 5;
const SLOT_COUNT = 5;

const PRIZES: Prize[] = [
  {
    id: "coin-cloud",
    emoji: "🪙",
    title: "Kumi Dollar Cloud",
    description: "A shiny Kumi Dollar gift for happy players.",
    type: "currency",
    xp: 6,
    coins: 18,
    weight: 20,
    catchRate: 0.9,
    colorClass: "from-kumi-yellow/40 to-kumi-yellow/10",
  },
  {
    id: "spark-rocket",
    emoji: "⚡",
    title: "Spark Rocket",
    description: "Fast energy that gives extra XP.",
    type: "currency",
    xp: 24,
    coins: 4,
    weight: 18,
    catchRate: 0.84,
    colorClass: "from-kumi-blue/35 to-kumi-blue/10",
  },
  {
    id: "star-sticker",
    emoji: "🌟",
    title: "Star Sticker",
    description: "A bright sticker for your toy box.",
    type: "item",
    xp: 10,
    coins: 0,
    itemName: "Star Sticker",
    weight: 15,
    catchRate: 0.8,
    colorClass: "from-kumi-yellow/45 to-white",
  },
  {
    id: "toy-bear",
    emoji: "🧸",
    title: "Toy Bear",
    description: "A soft bear waiting for a new friend.",
    type: "item",
    xp: 12,
    coins: 0,
    itemName: "Toy Bear",
    weight: 14,
    catchRate: 0.74,
    colorClass: "from-kumi-coral/35 to-white",
  },
  {
    id: "rainbow-box",
    emoji: "🎁",
    title: "Rainbow Box",
    description: "Open it to get Kumi Dollar and XP together.",
    type: "mixed",
    xp: 16,
    coins: 12,
    itemName: "Rainbow Box",
    weight: 12,
    catchRate: 0.66,
    colorClass: "from-kumi-purple/35 to-white",
  },
  {
    id: "ticket-pass",
    emoji: "🎟️",
    title: "Happy Ticket",
    description: "A special ticket with bonus surprises.",
    type: "mixed",
    xp: 18,
    coins: 10,
    itemName: "Happy Ticket",
    weight: 10,
    catchRate: 0.58,
    colorClass: "from-kumi-green/35 to-white",
  },
  {
    id: "mega-gem",
    emoji: "💎",
    title: "Gem Box",
    description: "A sparkling box with a big reward.",
    type: "mixed",
    xp: 28,
    coins: 25,
    itemName: "Gem Box",
    weight: 7,
    catchRate: 0.46,
    colorClass: "from-kumi-blue/40 to-white",
  },
  {
    id: "gold-crown",
    emoji: "👑",
    title: "Golden Crown",
    description: "A super rare crown for lucky children.",
    type: "mixed",
    xp: 36,
    coins: 40,
    itemName: "Golden Crown",
    weight: 4,
    catchRate: 0.34,
    colorClass: "from-kumi-yellow/50 to-kumi-coral/15",
  },
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function pickWeightedPrize() {
  const totalWeight = PRIZES.reduce((sum, prize) => sum + prize.weight, 0);
  let randomValue = Math.random() * totalWeight;

  for (const prize of PRIZES) {
    randomValue -= prize.weight;
    if (randomValue <= 0) return prize;
  }

  return PRIZES[0];
}

function buildMachineSlots(): MachineSlot[] {
  return Array.from({ length: SLOT_COUNT }, (_, index) => ({
    id: `slot-${index}-${Math.random().toString(36).slice(2, 7)}`,
    prize: pickWeightedPrize(),
  }));
}

function prizePreviewText(prize: Prize) {
  const parts = [];

  if (prize.coins > 0) parts.push(`🪙 ${prize.coins} Kumi Dollar`);
  if (prize.xp > 0) parts.push(`⭐ ${prize.xp} XP`);
  if (prize.itemName) parts.push(`🎁 ${prize.itemName}`);

  return parts.join(" • ");
}

export function LuckyMachineGame({
  onReward,
  availableCoins = 0,
  onSpendCoins,
}: LuckyMachineProps) {
  const [phase, setPhase] = useState<ClawPhase>("idle");
  const [spins, setSpins] = useState(0);
  const [targetIndex, setTargetIndex] = useState(2);
  const [machineSlots, setMachineSlots] = useState<MachineSlot[]>(() =>
    buildMachineSlots(),
  );
  const [lastPrize, setLastPrize] = useState<Prize | null>(null);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const [openedSlotIndex, setOpenedSlotIndex] = useState<number | null>(null);
  const [inventory, setInventory] = useState<Record<string, number>>({});
  const [history, setHistory] = useState<Prize[]>([]);
  const [lastFreeSpinDate, setLastFreeSpinDate] = useState("");
  const [statusText, setStatusText] = useState(
    "Katta sariq tugmani bosing, keyin chap yoki o'ngni tanlang.",
  );
  const [countdown, setCountdown] = useState(0);
  const [dropDepth, setDropDepth] = useState(0);
  const [showWinFlash, setShowWinFlash] = useState(false);
  const [showNearMiss, setShowNearMiss] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(FREE_SPIN_KEY) ?? "";
    setLastFreeSpinDate(saved);
  }, []);

  const totalXpWon = useMemo(
    () => history.reduce((sum, prize) => sum + prize.xp, 0),
    [history],
  );
  const totalCoinsWon = useMemo(
    () => history.reduce((sum, prize) => sum + prize.coins, 0),
    [history],
  );

  const hasFreeSpin = lastFreeSpinDate !== todayKey();

  const refreshMachinePrizes = () => {
    const nextSlots = buildMachineSlots();
    setMachineSlots(nextSlots);
    setSelectedPrize(null);
    setOpenedSlotIndex(null);
  };

  const moveTarget = (direction: "left" | "right") => {
    if (phase !== "aiming") return;

    setTargetIndex((current) => {
      const next =
        direction === "left"
          ? Math.max(0, current - 1)
          : Math.min(SLOT_COUNT - 1, current + 1);
      return next;
    });
  };

  const startTurn = () => {
    if (phase === "aiming" || phase === "dropping" || phase === "lifting") {
      return;
    }

    if (hasFreeSpin) {
      const today = todayKey();
      localStorage.setItem(FREE_SPIN_KEY, today);
      setLastFreeSpinDate(today);
      setStatusText("Bepul urinish boshlandi. Toyni tanlang!");
    } else {
      const canSpend = onSpendCoins?.({
        coins: SPIN_COST,
        source: "lucky-machine-spin",
      });

      if (!canSpend) {
        setStatusText("Yana o'ynash uchun Kumi Dollar yetarli emas.");
        return;
      }

      setStatusText("Kumi Dollar ishlatildi. Endi toyga yetib boring!");
    }

    setLastPrize(null);
    setShowWinFlash(false);
    setShowNearMiss(false);
    setDropDepth(0);
    setCountdown(8);
    setTargetIndex(2);
    setSelectedPrize(null);
    setOpenedSlotIndex(null);
    setPhase("aiming");
  };

  const dropClaw = useCallback(
    (auto = false) => {
      if (phase !== "aiming") return;

      const targetSlot = machineSlots[targetIndex];
      if (!targetSlot) return;

      setPhase("dropping");
      setDropDepth(100);
      setStatusText(
        auto ? "Vaqt tugadi. Mashina o'zi tashladi!" : "Ushlab ko'ryapmiz...",
      );

      window.setTimeout(() => {
        const roll = Math.random();
        const won = roll <= targetSlot.prize.catchRate;
        const nearMiss = !won && roll <= targetSlot.prize.catchRate + 0.16;

        setSpins((value) => value + 1);
        setPhase("lifting");
        setDropDepth(28);

        if (won) {
          setLastPrize(targetSlot.prize);
          setSelectedPrize(targetSlot.prize);
          setOpenedSlotIndex(targetIndex);
          setHistory((prev) => [targetSlot.prize, ...prev].slice(0, 8));
          setShowWinFlash(true);

          if (targetSlot.prize.itemName) {
            setInventory((prev) => ({
              ...prev,
              [targetSlot.prize.itemName!]:
                (prev[targetSlot.prize.itemName!] ?? 0) + 1,
            }));
          }

          onReward?.({
            xp: targetSlot.prize.xp,
            coins: targetSlot.prize.coins,
            source: "lucky-machine",
          });

          setStatusText(`Zo'r! ${targetSlot.prize.title} chiqdi!`);
        } else {
          setLastPrize(null);
          setShowNearMiss(nearMiss);
          onReward?.({ xp: 2, coins: 0, source: "lucky-machine" });
          setStatusText(
            nearMiss
              ? "Sal qoldi! Keyingi safar albatta tutasiz. +2 XP"
              : "Bu safar chiqmadi. Baribir +2 XP oldingiz.",
          );
        }

        const refreshedSlots = buildMachineSlots();

        window.setTimeout(() => {
          setMachineSlots(refreshedSlots);
          setTargetIndex(2);
          setDropDepth(0);
          setPhase("idle");
          setOpenedSlotIndex(null);
          setSelectedPrize(null);
          window.setTimeout(() => {
            setShowWinFlash(false);
            setShowNearMiss(false);
          }, 800);
        }, 700);
      }, 1100);
    },
    [machineSlots, onReward, phase, targetIndex],
  );

  useEffect(() => {
    if (phase !== "aiming") return;

    const timerId = window.setInterval(() => {
      setCountdown((value) => {
        if (value <= 1) {
          window.clearInterval(timerId);
          dropClaw(true);
          return 0;
        }
        return value - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase, dropClaw]);

  const simpleStatus =
    phase === "aiming"
      ? "Toy tanlang"
      : phase === "dropping"
        ? "Tushyapti"
        : phase === "lifting"
          ? "Ko'taryapti"
          : "Tayyor";

  function boxRarity(catchRate: number) {
    if (catchRate >= 0.8)
      return {
        border: "border-kumi-green/60",
        bg: "bg-kumi-green/15",
        label: "Oson",
        dot: "bg-kumi-green-dark",
      };
    if (catchRate >= 0.6)
      return {
        border: "border-kumi-blue/60",
        bg: "bg-kumi-blue/15",
        label: "O'rta",
        dot: "bg-kumi-blue-dark",
      };
    if (catchRate >= 0.45)
      return {
        border: "border-kumi-yellow-dark/60",
        bg: "bg-kumi-yellow/25",
        label: "Qiyin",
        dot: "bg-kumi-yellow-dark",
      };
    if (catchRate >= 0.3)
      return {
        border: "border-kumi-coral/60",
        bg: "bg-kumi-coral/20",
        label: "Kam",
        dot: "bg-kumi-coral",
      };
    return {
      border: "border-yellow-400/80",
      bg: "bg-yellow-50",
      label: "Nadir",
      dot: "bg-yellow-500",
    };
  }

  return (
    <div className="space-y-5">
      <KumiCard
        variant="yellow"
        bordered
        className="overflow-hidden bg-gradient-to-b from-kumi-yellow/25 via-white to-kumi-blue/10"
      >
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-3xl font-black text-kumi-text">
              🎁 Lucky Machine
            </p>
            <p className="mt-1 text-sm font-semibold text-kumi-muted">
              Qutini tanlang, tushiring — ichida nima borligini bilmaysiz!
            </p>
          </div>

          <div className="grid gap-2 grid-cols-1 sm:grid-cols-3">
            <KumiCard variant="blue" bordered className="text-center p-3">
              <p className="text-3xl">1️⃣</p>
              <p className="mt-1 text-xs font-black text-kumi-text">
                ✨ Boshlash
              </p>
            </KumiCard>
            <KumiCard variant="green" bordered className="text-center p-3">
              <p className="text-3xl">2️⃣</p>
              <p className="mt-1 text-xs font-black text-kumi-text">
                ⬅➡ Harakat
              </p>
            </KumiCard>
            <KumiCard variant="coral" bordered className="text-center p-3">
              <p className="text-3xl">3️⃣</p>
              <p className="mt-1 text-xs font-black text-kumi-text">
                ⬇ Tushir!
              </p>
            </KumiCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.4fr_0.9fr]">
            {/* Machine cabinet */}
            <div className="rounded-[28px] border-4 border-kumi-blue/30 bg-white p-4 shadow-kumi-card">
              <div
                className={`relative overflow-hidden rounded-[24px] border-4 border-kumi-yellow-dark/30 bg-gradient-to-b from-kumi-blue/10 to-kumi-yellow/10 p-4 ${showNearMiss ? "machine-wiggle" : ""}`}
              >
                {/* Status bar */}
                <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl bg-kumi-blue/10 px-4 py-3">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wide text-kumi-muted">
                      Holat
                    </p>
                    <p className="text-lg font-black text-kumi-text">
                      {simpleStatus}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black uppercase tracking-wide text-kumi-muted">
                      Timer
                    </p>
                    <p className="text-lg font-black text-kumi-coral">
                      {phase === "aiming" ? `${countdown}s` : "--"}
                    </p>
                  </div>
                </div>

                {/* Claw */}
                <div className="relative mb-4 h-24 rounded-2xl bg-kumi-blue/10 overflow-hidden">
                  <div
                    className="absolute top-2 flex justify-center transition-all duration-300"
                    style={{
                      left: `${((targetIndex + 0.5) / SLOT_COUNT) * 100}%`,
                      transform: "translateX(-50%)",
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-3xl">🕹️</span>
                      <span
                        className="w-1 rounded-full bg-kumi-blue-dark transition-all duration-300"
                        style={{ height: `${14 + dropDepth * 0.36}px` }}
                      />
                      <span className="-mt-1 text-xl">🪝</span>
                    </div>
                  </div>
                </div>

                {/* Mystery boxes — no peeking, just aim and drop */}
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {machineSlots.map((slot, index) => {
                    const isActive = index === targetIndex;
                    const isOpened = openedSlotIndex === index && showWinFlash;

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          if (phase === "aiming") setTargetIndex(index);
                        }}
                        className={`relative rounded-2xl border-2 p-2 text-center transition-all duration-200 ${
                          isActive
                            ? "border-kumi-yellow-dark/60 bg-kumi-yellow/20 scale-[1.06] shadow-md"
                            : "border-black/12 bg-white hover:bg-kumi-yellow/10"
                        } ${isOpened ? "win-pop" : ""}`}
                      >
                        <div className="py-3 text-center">
                          {isOpened ? (
                            <p className="text-3xl">{slot.prize.emoji}</p>
                          ) : (
                            <div className="flex flex-col items-center gap-1">
                              <p className="text-3xl">📦</p>
                              <p className="text-xs font-black text-kumi-muted">
                                ?
                              </p>
                            </div>
                          )}
                        </div>

                        {isActive && (
                          <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-kumi-yellow px-2 py-0.5 text-[9px] font-black text-kumi-text whitespace-nowrap">
                            ▼ bu
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-center text-xs font-bold text-kumi-blue-dark">
                  📦 Qutini tanlang va tushiring — ichida nima borligini
                  bilmaysiz!
                </p>
              </div>

              {/* Controls */}
              <div className="mt-4 grid gap-3 grid-cols-1 sm:grid-cols-3">
                <KumiButton
                  size="md"
                  variant="secondary"
                  onClick={() => moveTarget("left")}
                  disabled={phase !== "aiming" || targetIndex === 0}
                >
                  ⬅
                </KumiButton>
                <KumiButton
                  size="md"
                  variant="danger"
                  onClick={() => dropClaw(false)}
                  disabled={phase !== "aiming"}
                >
                  ⬇ Tush
                </KumiButton>
                <KumiButton
                  size="md"
                  variant="secondary"
                  onClick={() => moveTarget("right")}
                  disabled={
                    phase !== "aiming" || targetIndex === SLOT_COUNT - 1
                  }
                >
                  ➡
                </KumiButton>
              </div>

              <KumiButton
                className="mt-4"
                size="lg"
                fullWidth
                variant="primary"
                onClick={startTurn}
                disabled={
                  phase === "aiming" ||
                  phase === "dropping" ||
                  phase === "lifting"
                }
              >
                {hasFreeSpin ? "✨ Boshlash" : `✨ O'ynash (${SPIN_COST} 🪙)`}
              </KumiButton>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <KumiCard variant="green" bordered className="text-center p-3">
                  <p className="text-xs font-black uppercase text-kumi-muted">
                    Kumi Dollar
                  </p>
                  <p className="text-xl font-black text-kumi-text">
                    🪙 {availableCoins}
                  </p>
                </KumiCard>
                <KumiCard variant="blue" bordered className="text-center p-3">
                  <p className="text-xs font-black uppercase text-kumi-muted">
                    Urinish
                  </p>
                  <p className="text-xl font-black text-kumi-text">{spins}</p>
                </KumiCard>
                <KumiCard variant="coral" bordered className="text-center p-3">
                  <p className="text-xs font-black uppercase text-kumi-muted">
                    Xabar
                  </p>
                  <p className="text-sm font-black text-kumi-text">
                    {simpleStatus}
                  </p>
                </KumiCard>
              </div>
            </div>

            {/* Side panel */}
            <div className="space-y-4">
              <KumiCard variant="green" bordered className="space-y-3 p-5">
                <p className="text-lg font-black text-kumi-text">
                  🎉 Yutgan sovg'a!
                </p>

                {selectedPrize ? (
                  <div className="space-y-3">
                    <div
                      className={`rounded-3xl bg-gradient-to-b ${selectedPrize.colorClass} border border-black/10 p-4 text-center`}
                    >
                      <p className="text-6xl">{selectedPrize.emoji}</p>
                      <p className="mt-2 text-xl font-black text-kumi-text">
                        {selectedPrize.title}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-kumi-muted">
                      {selectedPrize.description}
                    </p>
                    <div className="rounded-2xl bg-white px-4 py-3 text-sm font-black text-kumi-text border border-black/10">
                      {prizePreviewText(selectedPrize)}
                    </div>
                    <div className="rounded-2xl bg-kumi-yellow/20 border border-kumi-yellow-dark/30 px-4 py-2 text-center">
                      <p className="text-xs font-black text-kumi-muted uppercase">
                        Tutish shansi
                      </p>
                      <p className="text-2xl font-black text-kumi-text">
                        {Math.round(selectedPrize.catchRate * 100)}%
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl border-2 border-dashed border-kumi-green/40 p-6 text-center">
                    <p className="text-4xl">🎰</p>
                    <p className="mt-2 text-sm font-bold text-kumi-muted">
                      Hali sovg'a yo'q
                    </p>
                    <p className="mt-1 text-xs font-semibold text-kumi-muted">
                      O'ynab ko'ring — nima chiqishini bilmaysiz!
                    </p>
                  </div>
                )}
              </KumiCard>

              <KumiCard variant="blue" bordered className="space-y-2 p-5">
                <p className="text-lg font-black text-kumi-text">
                  📣 Mashina xabari
                </p>
                <p className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-kumi-text border border-black/10">
                  {statusText}
                </p>
                {lastPrize && (
                  <div className="rounded-2xl bg-kumi-green/15 border border-kumi-green/30 px-4 py-3">
                    <p className="font-black text-kumi-text">
                      {lastPrize.emoji} {lastPrize.title} yutib olindi!
                    </p>
                    <p className="text-sm font-bold text-kumi-muted">
                      {prizePreviewText(lastPrize)}
                    </p>
                  </div>
                )}
              </KumiCard>
            </div>
          </div>
        </div>
      </KumiCard>

      {/* All prizes legend */}
      <KumiCard bordered className="space-y-4 p-5">
        <p className="text-lg font-black text-kumi-text">
          🎁 Mashinada qanday sovg'alar bor?
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PRIZES.map((prize) => {
            const rarity = boxRarity(prize.catchRate);
            return (
              <div
                key={prize.id}
                className={`rounded-2xl border-2 ${rarity.border} ${rarity.bg} p-3 text-center`}
              >
                <p className="text-3xl">{prize.emoji}</p>
                <p className="mt-1 text-xs font-black text-kumi-text leading-tight">
                  {prize.title}
                </p>
                <span
                  className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-black text-white ${rarity.dot}`}
                >
                  {rarity.label}
                </span>
              </div>
            );
          })}
        </div>
      </KumiCard>

      <div className="grid gap-4 lg:grid-cols-3">
        <KumiCard bordered className="space-y-3 p-5">
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-kumi-blue-dark" />
            <p className="text-lg font-black text-kumi-text">Toy box</p>
          </div>
          {Object.keys(inventory).length === 0 ? (
            <p className="text-sm font-semibold text-kumi-muted">
              Hali sovg'a yo'q. Yutgan narsalaringiz shu yerda chiqadi.
            </p>
          ) : (
            <div className="space-y-2">
              {Object.entries(inventory).map(([itemName, count]) => {
                const prize = PRIZES.find(
                  (entry) => entry.itemName === itemName,
                );
                return (
                  <button
                    key={itemName}
                    type="button"
                    onClick={() => setSelectedPrize(prize ?? null)}
                    className="flex w-full items-center justify-between rounded-2xl border border-kumi-blue/25 bg-kumi-blue/10 px-4 py-3 text-left transition hover:bg-kumi-blue/15"
                  >
                    <span className="font-black text-kumi-text">
                      {prize?.emoji ?? "🎁"} {itemName}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-kumi-text">
                      x{count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </KumiCard>

        <KumiCard bordered className="space-y-3 p-5">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-kumi-yellow-dark" />
            <p className="text-lg font-black text-kumi-text">Bugungi natija</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-kumi-yellow/15 p-4 text-center">
              <p className="text-xs font-black uppercase text-kumi-muted">XP</p>
              <p className="text-2xl font-black text-kumi-text">
                ⭐ {totalXpWon}
              </p>
            </div>
            <div className="rounded-2xl bg-kumi-green/15 p-4 text-center">
              <p className="text-xs font-black uppercase text-kumi-muted">
                Kumi Dollar
              </p>
              <p className="text-2xl font-black text-kumi-text">
                🪙 {totalCoinsWon}
              </p>
            </div>
          </div>
        </KumiCard>

        <KumiCard bordered className="space-y-3 p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-kumi-coral" />
            <p className="text-lg font-black text-kumi-text">
              So'nggi sovg'alar
            </p>
          </div>
          {history.length === 0 ? (
            <p className="text-sm font-semibold text-kumi-muted">
              Hali natija yo'q. O'yinni boshlang.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {history.map((prize, index) => (
                <button
                  key={`${prize.id}-${index}`}
                  type="button"
                  onClick={() => setSelectedPrize(prize)}
                  className="rounded-full border border-kumi-yellow-dark/25 bg-kumi-yellow/15 px-3 py-2 text-xs font-black text-kumi-text transition hover:bg-kumi-yellow/25"
                >
                  {prize.emoji} {prize.title}
                </button>
              ))}
            </div>
          )}
        </KumiCard>
      </div>

      <style jsx>{`
        .machine-wiggle {
          animation: machineWiggle 0.25s ease-in-out 3;
        }

        .win-pop {
          animation: winPop 0.6s ease-out;
        }

        @keyframes machineWiggle {
          0% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          50% {
            transform: translateX(5px);
          }
          100% {
            transform: translateX(0);
          }
        }

        @keyframes winPop {
          0% {
            transform: scale(1);
          }
          30% {
            transform: scale(1.15);
          }
          60% {
            transform: scale(0.95);
          }
          100% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
