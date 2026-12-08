import { motion } from "framer-motion";
import { useDevice } from "@/lib/device-context";
import { MODES } from "@/lib/modes";
import { cn } from "@/lib/utils";

export default function Modes() {
  const { modeIndex, setModeIndex } = useDevice();

  return (
    <section data-modes data-pose="modes" className="relative lg:h-screen">
      <div className="container-x grid grid-cols-1 lg:h-full lg:grid-cols-12 lg:items-center">
        <div className="pt-[44vh] pb-16 lg:col-span-6 lg:py-0 lg:pt-0">
          <div className="rounded-2xl bg-ivory/85 p-6 backdrop-blur-md lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <h2 className="display-lg max-w-[12ch] text-balance font-semibold">Five routines. One ritual.</h2>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-slate">
              The planned ARC One experience keeps interaction simple. Each routine sets the light, the guidance and what the display shows. Scroll to move through them.
            </p>

            <ol className="mt-8 space-y-1">
              {MODES.map((m, i) => {
                const active = i === modeIndex;
                return (
                  <li key={m.id} data-mode-item>
                    <button
                      onClick={() => setModeIndex(i)}
                      className={cn("group flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors duration-500", active ? "bg-white" : "hover:bg-white/60")}
                    >
                      <motion.span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        animate={{ background: m.led, scale: active ? 1.4 : 1, boxShadow: active ? `0 0 14px ${m.led}` : "0 0 0 transparent" }}
                        transition={{ duration: 0.5 }}
                      />
                      <motion.span
                        className="font-display font-semibold tracking-tight text-navy"
                        animate={{ fontSize: active ? "1.75rem" : "1.125rem", opacity: active ? 1 : 0.55 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {m.label}
                      </motion.span>
                      <motion.span
                        className="ml-auto hidden text-right text-[13px] text-slate sm:block"
                        animate={{ opacity: active ? 1 : 0, x: active ? 0 : 12 }}
                        transition={{ duration: 0.5 }}
                      >
                        {m.status} · {m.percent}%
                      </motion.span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <motion.p key={modeIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 max-w-[48ch] text-[14px] leading-relaxed text-slate">
              {MODES[modeIndex].description} Routines are concepts under evaluation and may change.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
