import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type QA = { q: string; a: string };

export function Accordion({ items, className }: { items: QA[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={cn("rounded-xl border transition-colors duration-500", isOpen ? "border-navy/30 bg-white" : "border-navy/10 bg-white/60 hover:bg-white")}>
            <button className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
              <span className="font-display text-[17px] font-medium text-navy sm:text-lg">{it.q}</span>
              <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="shrink-0 text-navy">
                <Plus size={20} strokeWidth={1.6} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div key="content" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <p className="max-w-2xl px-6 pb-6 text-[15px] leading-relaxed text-slate">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
