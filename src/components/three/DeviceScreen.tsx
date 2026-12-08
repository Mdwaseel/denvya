import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { Brain, Check } from "lucide-react";
import type { DeviceMode } from "@/lib/modes";
import { greetingForNow } from "@/lib/utils";

type Props = { mode: DeviceMode; name: string; dim?: boolean; percent?: number | null };

export default function DeviceScreen({ mode, name, dim, percent }: Props) {
  const [shown, setShown] = useState(0);
  const target = percent ?? mode.percent;

  useEffect(() => {
    const controls = animate(shown, target, {
      duration: percent != null ? 0.25 : 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  const r = 50;
  const c = 2 * Math.PI * r;

  return (
    <div className="device-screen" style={{ opacity: dim ? 0.78 : 1 }}>
      <div style={{ textAlign: "center", lineHeight: 1.25 }}>
        <div style={{ fontSize: 15, fontWeight: 500, letterSpacing: "-0.01em" }}>{greetingForNow()}</div>
        <div style={{ fontSize: 15, fontWeight: 500, letterSpacing: "-0.01em", opacity: 0.95 }}>{name || "there"}</div>
      </div>

      <div className="ds-ring">
        <svg viewBox="0 0 120 120" width="108" height="108">
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
          <motion.circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={mode.ring}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={false}
            animate={{ strokeDashoffset: c * (1 - target / 100), stroke: mode.ring }}
            transition={{ duration: percent != null ? 0.25 : 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <motion.div className="ds-icon" animate={{ color: mode.ring }} transition={{ duration: 0.8 }}>
          <Brain size={44} strokeWidth={1.6} />
        </motion.div>
      </div>

      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
          {shown}%
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, fontSize: 12.5, opacity: 0.9, marginTop: 2 }}>
          <span>{mode.status}</span>
          <span style={{ display: "inline-grid", placeItems: "center", width: 14, height: 14, borderRadius: 999, background: "#34d399", color: "#04110b" }}>
            <Check size={9} strokeWidth={3.5} />
          </span>
        </div>
      </div>
    </div>
  );
}
