import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { MODES, type DeviceMode } from "./modes";

type DeviceState = {
  mode: DeviceMode;
  modeIndex: number;
  setModeId: (id: string) => void;
  setModeIndex: (i: number) => void;
  cycleMode: () => void;
  name: string;
  setName: (n: string) => void;
  /** When set, the display shows this percentage instead of the mode's own (scroll-driven counting). */
  percentOverride: number | null;
  setPercentOverride: (p: number | null) => void;
};

const DeviceContext = createContext<DeviceState | null>(null);

export function DeviceProvider({ children }: { children: ReactNode }) {
  const [modeIndex, setIndex] = useState(0);
  const [name, setName] = useState("Isaac");
  const [percentOverride, setPercentOverride] = useState<number | null>(null);

  // stable callbacks: the scroll choreography subscribes to these once and must not be rebuilt on every change
  const setModeIndex = useCallback((i: number) => setIndex(((i % MODES.length) + MODES.length) % MODES.length), []);
  const setModeId = useCallback((id: string) => setIndex(Math.max(0, MODES.findIndex((m) => m.id === id))), []);
  const cycleMode = useCallback(() => setIndex((i) => (i + 1) % MODES.length), []);

  const value = useMemo<DeviceState>(
    () => ({
      mode: MODES[modeIndex] ?? MODES[0],
      modeIndex,
      setModeId,
      setModeIndex,
      cycleMode,
      name,
      setName,
      percentOverride,
      setPercentOverride,
    }),
    [modeIndex, name, percentOverride, setModeId, setModeIndex, cycleMode],
  );

  return <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>;
}

export function useDevice() {
  const ctx = useContext(DeviceContext);
  if (!ctx) throw new Error("useDevice must be used inside DeviceProvider");
  return ctx;
}
