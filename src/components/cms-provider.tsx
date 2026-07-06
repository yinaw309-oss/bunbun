"use client";

import seedState from "@/data/seed-content.json";
import type { CmsState } from "@/lib/types";
import { createLocalStorageCmsAdapter } from "@/lib/cms-adapter.mjs";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type CmsContextValue = {
  state: CmsState;
  saveState: (nextState: CmsState) => void;
  resetState: () => void;
  isHydrated: boolean;
};

const CmsContext = createContext<CmsContextValue | null>(null);
const typedSeed = seedState as CmsState;

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CmsState>(typedSeed);
  const [isHydrated, setIsHydrated] = useState(false);

  const adapter = useMemo(() => {
    if (typeof window === "undefined") return null;
    return createLocalStorageCmsAdapter(typedSeed);
  }, []);

  useEffect(() => {
    if (!adapter) return;
    setState(adapter.getState());
    setIsHydrated(true);

    const onUpdate = (event: Event) => {
      const next = (event as CustomEvent<CmsState>).detail;
      if (next) setState(next);
    };

    window.addEventListener("bunbun-cms-updated", onUpdate);
    return () => window.removeEventListener("bunbun-cms-updated", onUpdate);
  }, [adapter]);

  const value = useMemo<CmsContextValue>(
    () => ({
      state,
      saveState(nextState) {
        if (!adapter) return;
        setState(adapter.saveState(nextState));
      },
      resetState() {
        if (!adapter) return;
        setState(adapter.resetState());
      },
      isHydrated
    }),
    [adapter, isHydrated, state]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const value = useContext(CmsContext);
  if (!value) throw new Error("useCms must be used inside CmsProvider");
  return value;
}
