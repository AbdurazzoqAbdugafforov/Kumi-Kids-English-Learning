"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/providers/AuthProvider";

type DisplayMode = "kids" | "parents";

interface DisplayModeContextValue {
  mode: DisplayMode;
  isParentsMode: boolean;
  setMode: (mode: DisplayMode) => void;
  toggleMode: () => void;
}

const STORAGE_KEY = "kumi-display-mode";
const LEGACY_STORAGE_KEY = STORAGE_KEY;

function getStorageKey(userId?: string) {
  return userId ? `${STORAGE_KEY}-${userId}` : STORAGE_KEY;
}

const DisplayModeContext = createContext<DisplayModeContextValue | null>(null);

export function DisplayModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const [mode, setModeState] = useState<DisplayMode>("kids");

  useEffect(() => {
    const key = getStorageKey(user?.id);
    const saved =
      localStorage.getItem(key) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (saved === "parents" || saved === "kids") {
      setModeState(saved);
      localStorage.setItem(key, saved);
      return;
    }
    setModeState("kids");
  }, [user?.id]);

  useEffect(() => {
    localStorage.setItem(getStorageKey(user?.id), mode);
    document.body.classList.remove("kids-mode", "parents-mode");
    document.body.classList.add(
      mode === "parents" ? "parents-mode" : "kids-mode",
    );
  }, [mode, user?.id]);

  const setMode = (nextMode: DisplayMode) => setModeState(nextMode);
  const toggleMode = () =>
    setModeState((prev) => (prev === "parents" ? "kids" : "parents"));

  const value = useMemo(
    () => ({ mode, isParentsMode: mode === "parents", setMode, toggleMode }),
    [mode],
  );

  return (
    <DisplayModeContext.Provider value={value}>
      {children}
    </DisplayModeContext.Provider>
  );
}

export function useDisplayMode() {
  const context = useContext(DisplayModeContext);
  if (!context) {
    throw new Error("useDisplayMode must be used inside <DisplayModeProvider>");
  }
  return context;
}
