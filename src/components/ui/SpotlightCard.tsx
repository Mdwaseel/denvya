import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Card that lifts and sharpens its border on hover. Flat surfaces only. */
export function SpotlightCard({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-xl border transition-colors duration-500",
        dark ? "border-white/10 bg-white/[0.04] hover:border-champagne/60" : "border-navy/10 bg-white hover:border-navy/50",
        className,
      )}
    >
      <div className="relative">{children}</div>
    </motion.div>
  );
}
