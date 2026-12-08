import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Marquee({ children, className, slow }: { children: ReactNode; className?: string; slow?: boolean }) {
  return (
    <div className={cn("relative flex w-full overflow-hidden mask-fade-x", className)}>
      <div className={cn("flex w-max shrink-0 items-center", slow ? "animate-marquee-slow" : "animate-marquee")} style={{ willChange: "transform" }}>
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
