"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Hammer, Home, RefreshCw } from "lucide-react";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiCard } from "@/components/ui/KumiCard";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface HouseBuilderGameProps {
  availableCoins: number;
  onSpendCoins?: (spend: SpendPayload) => boolean;
}
type SpendPayload = {
  coins: number;
  source: "house-builder-build";
};

type BuildPartId =
  | "foundation"
  | "walls"
  | "roof"
  | "door"
  | "windows"
  | "garden";

interface BuildPart {
  id: BuildPartId;
  label: string;
  emoji: string;
  cost: number;
}

const PARTS: BuildPart[] = [
  { id: "foundation", label: "Poydevor", emoji: "🪨", cost: 6 },
  { id: "walls", label: "Devor", emoji: "🧱", cost: 10 },
  { id: "roof", label: "Tom", emoji: "🏠", cost: 12 },
  { id: "door", label: "Eshik", emoji: "🚪", cost: 6 },
  { id: "windows", label: "Deraza", emoji: "🪟", cost: 8 },
  { id: "garden", label: "Bog'cha", emoji: "🌳", cost: 5 },
];

const LS_BUILD_KEY = "kumi-house-builder-state";

function allBuilt(state: Record<BuildPartId, boolean>) {
  return PARTS.every((part) => state[part.id]);
}

export function HouseBuilderGame({
  availableCoins,
  onSpendCoins,
}: HouseBuilderGameProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number>();
  const houseRef = useRef<{
    base: THREE.Mesh;
    walls: THREE.Mesh;
    roof: THREE.Mesh;
    door: THREE.Mesh;
    windows: THREE.Mesh[];
    tree: THREE.Mesh;
  } | null>(null);

  const [built, setBuilt] = useState<Record<BuildPartId, boolean>>({
    foundation: false,
    walls: false,
    roof: false,
    door: false,
    windows: false,
    garden: false,
  });
  const [message, setMessage] = useState(
    "Kumi Dollar sarflab uy qismlarini bittadan qurishni boshlang.",
  );
  const [loaded, setLoaded] = useState(false);

  const builtCount = useMemo(
    () => PARTS.filter((part) => built[part.id]).length,
    [built],
  );
  const progress = Math.round((builtCount / PARTS.length) * 100);
  const nextPart = useMemo(
    () => PARTS.find((part) => !built[part.id]),
    [built],
  );
  const nextPartId = nextPart?.id;
  const isComplete = allBuilt(built);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem(LS_BUILD_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Record<BuildPartId, boolean>;
        setBuilt((prev) => ({ ...prev, ...parsed }));
        setMessage("Saqlangan loyiha yuklandi. Qurishni davom ettiring.");
      }
    } catch {
      // ignore corrupted state
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isComplete) {
      setMessage("Tabriklaymiz! Uy to'liq qurildi. Yangi loyihani boshlang.");
    }
  }, [isComplete]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f9fbff");

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    mount.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(4.2, 4.6, 6.6);
    camera.lookAt(0, 1, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 0.85);
    sun.position.set(7, 10, 5);
    sun.castShadow = true;
    scene.add(sun);

    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshStandardMaterial({ color: "#daf7df", roughness: 1 }),
    );
    grass.rotation.x = -Math.PI / 2;
    grass.receiveShadow = true;
    scene.add(grass);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.2, 3.2),
      new THREE.MeshStandardMaterial({
        color: "#d9d9de",
        roughness: 0.9,
        transparent: true,
        opacity: 0.25,
      }),
    );
    base.position.y = 0.1;
    base.receiveShadow = true;
    scene.add(base);

    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(3, 2, 2.4),
      new THREE.MeshStandardMaterial({
        color: "#f3f4f6",
        roughness: 0.92,
        transparent: true,
        opacity: 0.18,
      }),
    );
    walls.position.y = 1.2;
    walls.castShadow = true;
    walls.receiveShadow = true;
    scene.add(walls);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(2.35, 1.25, 4),
      new THREE.MeshStandardMaterial({
        color: "#ef4444",
        roughness: 0.7,
        transparent: true,
        opacity: 0.18,
      }),
    );
    roof.position.y = 2.85;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    scene.add(roof);

    const door = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 1.15, 0.12),
      new THREE.MeshStandardMaterial({
        color: "#92400e",
        roughness: 0.6,
        transparent: true,
        opacity: 0.18,
      }),
    );
    door.position.set(0, 0.78, 1.26);
    door.castShadow = true;
    scene.add(door);

    const windowMaterial = new THREE.MeshStandardMaterial({
      color: "#60a5fa",
      metalness: 0.1,
      roughness: 0.2,
      transparent: true,
      opacity: 0.18,
    });

    const leftWindow = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.62, 0.08),
      windowMaterial,
    );
    leftWindow.position.set(-0.92, 1.45, 1.26);
    scene.add(leftWindow);

    const rightWindow = leftWindow.clone();
    rightWindow.position.x = 0.92;
    scene.add(rightWindow);

    const smoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 1.2, 14),
      new THREE.MeshStandardMaterial({ color: "#9ca3af", roughness: 0.8 }),
    );
    smoke.position.set(0.9, 3.24, -0.35);
    smoke.castShadow = true;
    scene.add(smoke);

    const treeTrunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.7, 12),
      new THREE.MeshStandardMaterial({ color: "#a16207", roughness: 0.8 }),
    );
    treeTrunk.position.set(-1.6, 0.35, -1.2);
    scene.add(treeTrunk);

    const treeCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 22, 16),
      new THREE.MeshStandardMaterial({ color: "#22c55e", roughness: 0.4 }),
    );
    treeCrown.position.set(-1.6, 0.9, -1.2);
    treeCrown.castShadow = true;
    scene.add(treeCrown);

    houseRef.current = {
      base,
      walls,
      roof,
      door,
      windows: [leftWindow, rightWindow],
      tree: treeCrown,
    };

    const clock = new THREE.Clock();
    const animate = () => {
      const delta = clock.getDelta();
      roof.rotation.y += delta * 0.22;
      renderer.render(scene, camera);
      frameRef.current = requestAnimationFrame(animate);
    };

    const resize = () => {
      const width = mount.clientWidth;
      const height = Math.max(260, Math.round(width * 0.58));
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      renderer.dispose();

      grass.geometry.dispose();
      (grass.material as THREE.Material).dispose();
      base.geometry.dispose();
      (base.material as THREE.Material).dispose();
      walls.geometry.dispose();
      (walls.material as THREE.Material).dispose();
      roof.geometry.dispose();
      (roof.material as THREE.Material).dispose();
      door.geometry.dispose();
      (door.material as THREE.Material).dispose();
      leftWindow.geometry.dispose();
      leftWindow.material.dispose();
      rightWindow.geometry.dispose();
      rightWindow.material.dispose();
      smoke.geometry.dispose();
      (smoke.material as THREE.Material).dispose();
      treeTrunk.geometry.dispose();
      (treeTrunk.material as THREE.Material).dispose();
      treeCrown.geometry.dispose();
      (treeCrown.material as THREE.Material).dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const house = houseRef.current;
    if (!house) return;

    if (loaded && typeof window !== "undefined") {
      localStorage.setItem(LS_BUILD_KEY, JSON.stringify(built));
    }

    const baseMaterial = house.base.material as THREE.MeshStandardMaterial;
    const wallsMaterial = house.walls.material as THREE.MeshStandardMaterial;
    const roofMaterial = house.roof.material as THREE.MeshStandardMaterial;
    const doorMaterial = house.door.material as THREE.MeshStandardMaterial;
    baseMaterial.opacity = built.foundation ? 1 : 0.25;
    wallsMaterial.opacity = built.walls ? 1 : 0.18;
    roofMaterial.opacity = built.roof ? 1 : 0.18;
    doorMaterial.opacity = built.door ? 1 : 0.18;

    for (const win of house.windows) {
      const material = win.material as THREE.MeshStandardMaterial;
      material.opacity = built.windows ? 0.75 : 0.18;
    }

    house.tree.visible = built.garden;
  }, [built, loaded]);

  const buyPart = (part: BuildPart) => {
    if (built[part.id]) {
      setMessage(`${part.label} allaqachon qurilgan.`);
      return;
    }

    if (part.id !== "foundation" && !built.foundation) {
      setMessage("Avval poydevorni quring.");
      return;
    }

    if (availableCoins < part.cost) {
      setMessage(`Kumi Dollar yetarli emas. ${part.cost} Kumi Dollar kerak.`);
      return;
    }

    const ok = onSpendCoins
      ? onSpendCoins({
          coins: part.cost,
          source: "house-builder-build",
        })
      : true;

    if (!ok) {
      setMessage(
        "Kumi Dollar sarflashda xatolik bo'ldi. Qayta urinib ko'ring.",
      );
      return;
    }

    setBuilt((prev) => ({ ...prev, [part.id]: true }));
    setMessage(`${part.emoji} ${part.label} qurildi!`);
  };

  const resetBuild = () => {
    setBuilt({
      foundation: false,
      walls: false,
      roof: false,
      door: false,
      windows: false,
      garden: false,
    });
    setMessage("Yangi loyiha boshlandi. Qismlarni Kumi Dollar bilan quring.");
  };

  return (
    <div className="space-y-6 font-body">
      <KumiCard
        variant="blue"
        bordered
        className="relative overflow-hidden bg-gradient-to-br from-kumi-blue/25 via-white to-kumi-yellow/20 animate-slide-up"
      >
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-kumi-yellow/40 blur-2xl" />
        <div className="absolute -left-16 bottom-0 h-32 w-32 rounded-full bg-kumi-blue/30 blur-2xl" />
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-kumi-sm">
                <Home className="h-6 w-6 text-kumi-blue-dark" />
              </div>
              <div>
                <p className="text-2xl font-black font-display text-kumi-text sm:text-3xl">
                  House Builder 3D
                </p>
                <p className="text-sm font-semibold text-kumi-muted">
                  Darsdan topilgan Kumi Dollarni sarflab uy quring va 3D
                  ko'rinishni to'ldiring.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <KumiBadge label="3D Builder" variant="blue" size="sm" />
              <KumiBadge
                label={`${builtCount}/${PARTS.length} qism`}
                variant="green"
                size="sm"
              />
              <KumiBadge
                label={`🪙 ${availableCoins}`}
                variant="yellow"
                size="sm"
              />
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-[1.3fr_0.7fr]">
            <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-kumi-sm">
              <ProgressBar
                value={progress}
                color="blue"
                size="lg"
                showLabel
                label="Umumiy progress"
              />
              <p className="mt-2 text-xs font-semibold text-kumi-muted">
                {isComplete
                  ? "Barcha qismlar tayyor! Endi yangi loyiha boshlashingiz mumkin."
                  : `Keyingi qadam: ${nextPart?.label} (${nextPart?.cost} Kumi Dollar).`}
              </p>
            </div>
            <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-kumi-sm">
              <p className="text-xs font-bold uppercase text-kumi-muted">
                Qurilish tartibi
              </p>
              <p className="mt-1 text-sm font-semibold text-kumi-text">
                Avval poydevorni quring, shundan keyin devor, tom va qolgan
                qismlar ochiladi.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <KumiBadge label="Poydevor" variant="yellow" size="sm" />
                <KumiBadge label="Devor" variant="blue" size="sm" />
                <KumiBadge label="Tom" variant="coral" size="sm" />
              </div>
            </div>
          </div>
        </div>
      </KumiCard>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <KumiCard bordered className="space-y-4 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase text-kumi-muted">
                  Keyingi qism
                </p>
                <p className="text-lg font-black text-kumi-text">
                  {nextPart
                    ? `${nextPart.emoji} ${nextPart.label}`
                    : "Hammasi tayyor"}
                </p>
                <p className="text-xs font-semibold text-kumi-muted">
                  {nextPart
                    ? `Narx: ${nextPart.cost} Kumi Dollar`
                    : "Barcha qismlar qurildi."}
                </p>
              </div>
              <KumiBadge
                label={nextPart ? `${nextPart.cost} Kumi Dollar` : "100%"}
                variant={nextPart ? "yellow" : "green"}
                size="sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-kumi-blue/10 p-4">
                <p className="text-xs font-bold uppercase text-kumi-muted">
                  Qurilgan
                </p>
                <p className="text-2xl font-black text-kumi-text">
                  {builtCount}/{PARTS.length}
                </p>
              </div>
              <div className="rounded-2xl bg-kumi-green/15 p-4">
                <p className="text-xs font-bold uppercase text-kumi-muted">
                  Mavjud Kumi Dollar
                </p>
                <p className="text-2xl font-black text-kumi-text">
                  🪙 {availableCoins}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-kumi-text">
              {message}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <KumiButton
                size="sm"
                variant="outline"
                onClick={resetBuild}
                icon={<RefreshCw className="w-4 h-4" />}
              >
                Qayta loyiha
              </KumiButton>
              <p className="text-xs font-semibold text-kumi-muted">
                Kumi Dollar yetmasa, darslarni davom ettirib Kumi Dollar
                yig'ing.
              </p>
            </div>
          </KumiCard>

          {isComplete && (
            <KumiCard
              variant="green"
              bordered
              className="text-center animate-bounce-in"
            >
              <p className="font-black text-kumi-text">
                🎉 Zo'r! Uyingiz tayyor bo'ldi.
              </p>
              <p className="text-sm font-semibold text-kumi-muted">
                Yangi dizayn bilan yana bir uy qurishni boshlang.
              </p>
            </KumiCard>
          )}
        </div>

        <KumiCard bordered className="p-5 animate-fade-in">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-lg font-black text-kumi-text">3D ko'rinish</p>
              <p className="text-xs font-semibold text-kumi-muted">
                Uy qurilishi jonli ko'rinishda.
              </p>
            </div>
            <KumiBadge label="Interaktiv" variant="blue" size="sm" />
          </div>
          <div className="mt-3 rounded-3xl border-2 border-black/10 bg-[radial-gradient(circle_at_top,_rgba(79,195,247,0.25),_rgba(255,255,255,0)_60%)] p-2 shadow-kumi-sm">
            <div
              ref={mountRef}
              className="w-full overflow-hidden rounded-2xl bg-gradient-to-br from-white via-white to-kumi-blue/10"
            />
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-kumi-muted">
            <span className="inline-flex h-2 w-2 rounded-full bg-kumi-green-dark" />
            Qismlar qo'shilgan sari model jonlanadi.
          </div>
        </KumiCard>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg font-black font-display text-kumi-text">
            Qurilish qismlari
          </p>
          <KumiBadge label="Boshlash" variant="yellow" size="sm" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PARTS.map((part) => {
            const isBuilt = built[part.id];
            const isLocked = !built.foundation && part.id !== "foundation";
            const isNext = nextPartId === part.id;

            return (
              <KumiCard
                key={part.id}
                bordered
                hoverable
                className={`relative space-y-2 p-4 ${
                  isBuilt
                    ? "border-kumi-green/40 bg-kumi-green/10"
                    : isLocked
                      ? "border-black/10 bg-black/5"
                      : "border-black/10 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-black text-kumi-text">
                    {part.emoji} {part.label}
                  </p>
                  {isBuilt ? (
                    <KumiBadge label="Tayyor" variant="green" size="sm" />
                  ) : isLocked ? (
                    <KumiBadge label="Yopiq" variant="gray" size="sm" />
                  ) : isNext ? (
                    <KumiBadge label="Keyingi" variant="blue" size="sm" />
                  ) : (
                    <KumiBadge label="Mavjud" variant="yellow" size="sm" />
                  )}
                </div>
                <p className="text-xs font-semibold text-kumi-muted">
                  Narx: {part.cost} Kumi Dollar
                </p>
                <KumiButton
                  size="sm"
                  fullWidth
                  variant={isBuilt ? "success" : isLocked ? "ghost" : "primary"}
                  onClick={() => buyPart(part)}
                  disabled={isBuilt || isLocked}
                  icon={<Hammer className="w-4 h-4" />}
                >
                  {isBuilt ? "Qurilgan" : "Qurish"}
                </KumiButton>
              </KumiCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
