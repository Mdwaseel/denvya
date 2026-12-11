import { asset } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

const links = [
  { href: "#oryn-1", label: "ORYN-1" },
  { href: "#technology", label: "Technology" },
  { href: "#connect", label: "Connect" },
  { href: "#about", label: "About" },
  { href: "#science", label: "Our Science" },
];

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <a href="#top" className={cn("flex items-center gap-3", className)} aria-label="Denvya home">
      <img src={asset("brand/logo-mark.png")} alt="" className="h-8 w-auto" />
      <span className={cn("wordmark text-[15px] leading-none", light ? "text-white" : "text-navy")}>Denvya</span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      // whichever section sits under the bar decides its colour
      const el = document.elementFromPoint(window.innerWidth / 2, 76);
      setDark(!!el?.closest("[data-theme='dark']"));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "relative transition-[background-color,border-color,backdrop-filter] duration-500",
          !scrolled
            ? "border-b border-transparent bg-transparent"
            : dark
              ? "border-b border-white/10 bg-navy/80 backdrop-blur-md"
              : "border-b border-navy/8 bg-ivory/85 backdrop-blur-md",
        )}
      >
        <div ref={bar} className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-champagne" aria-hidden />
        <div className="container-x flex h-[72px] items-center justify-between">
          <Logo light={dark} />
          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "relative text-[14px] font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:transition-[width] after:duration-300 hover:after:w-full",
                  dark ? "text-white/80 hover:text-white after:bg-white" : "text-navy/80 hover:text-navy after:bg-navy",
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <ButtonLink href="#waitlist" variant={dark ? "light" : "primary"} className="h-10 px-5 text-[14px]">
              Join the Waitlist
            </ButtonLink>
          </div>
          <button className={cn("grid h-10 w-10 place-items-center rounded-md md:hidden", dark ? "text-white" : "text-navy")} onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-navy text-white md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="container-x flex h-[72px] items-center justify-between">
              <Logo light />
              <button className="grid h-10 w-10 place-items-center rounded-md" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={22} strokeWidth={1.6} />
              </button>
            </div>
            <nav className="container-x mt-10 flex flex-col gap-2" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl font-semibold tracking-tight"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8">
                <ButtonLink href="#waitlist" variant="light" onClick={() => setOpen(false)}>
                  Join the Waitlist
                </ButtonLink>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
