import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { useDevice } from "@/lib/device-context";
import { MODES } from "@/lib/modes";
import { drag } from "@/lib/pose";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

function ModeSwitch() {
  const { mode, setModeId } = useDevice();
  return (
    <div className="flex flex-wrap items-center gap-1 rounded-full border border-navy/10 bg-white/70 p-1 backdrop-blur-sm" role="tablist" aria-label="Device modes">
      {MODES.map((m) => {
        const active = m.id === mode.id;
        return (
          <button
            key={m.id}
            role="tab"
            aria-selected={active}
            onClick={() => setModeId(m.id)}
            className={cn("relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300", active ? "text-white" : "text-navy/70 hover:text-navy")}
          >
            {active && <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.led, boxShadow: active ? `0 0 10px ${m.led}` : "none" }} />
              {m.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Dragging here spins the model. Only the hero has it, so page scrolling is never blocked elsewhere. */
function DragZone() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let last: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      last = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!last) return;
      drag.ry += (e.clientX - last.x) * 0.008;
      drag.rx = Math.max(-0.5, Math.min(0.5, drag.rx + (e.clientY - last.y) * 0.004));
      last = { x: e.clientX, y: e.clientY };
    };
    const up = () => (last = null);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);
  return <div ref={ref} className="absolute inset-0 hidden cursor-grab touch-none active:cursor-grabbing lg:block" aria-hidden />;
}

export default function Hero() {
  const copy = useRef<HTMLDivElement>(null);
  const { mode } = useDevice();

  useEffect(() => {
    const words = copy.current!.querySelectorAll("[data-w]");
    const rest = copy.current!.querySelectorAll("[data-r]");
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.fromTo(words, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.08 }, 0.1).fromTo(
      rest,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1 },
      0.5,
    );
    return () => {
      tl.kill();
    };
  }, []);

  const title = ["Intelligence", "in", "Every", "Ritual."];

  return (
    <section id="hero" data-pose="hero" className="relative flex min-h-screen flex-col pt-[72px] lg:h-screen lg:min-h-0">
      <div className="container-x relative grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
        <div ref={copy} data-hero-copy className="relative z-10 flex flex-col justify-start pt-6 lg:col-span-6 lg:justify-center lg:pt-0">
          <h1 className="display-xl max-w-[12ch] font-semibold">
            {title.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] pr-[0.18em] align-bottom">
                <span data-w className="inline-block">
                  {w}
                </span>
              </span>
            ))}
          </h1>
          <p data-r className="mt-5 max-w-[48ch] text-pretty text-[16px] leading-relaxed text-slate sm:text-lg">
            Introducing Denvya ARC One, a new approach to oral-care technology. <span className="hidden sm:inline">A U-shaped brushing architecture, thoughtful industrial design and an intelligent connected experience, designed to make everyday care more intuitive, informed and comfortable.</span>
            <span className="sm:hidden">A U-shaped brushing architecture, thoughtful design and an intelligent connected experience.</span>
          </p>
          <div data-r className="mt-7 flex flex-wrap items-center gap-4">
            <Magnetic>
              <ButtonLink href="#arc-one">
                Discover ARC One
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="#waitlist" variant="secondary">
                Be Part of the Journey
              </ButtonLink>
            </Magnetic>
          </div>
          <div data-r className="mt-5 flex items-center gap-2 text-[12px] text-navy/70 lg:hidden">
            <MousePointer2 size={13} strokeWidth={1.8} />
            Tap the device to change mode. ARC One is in development and shown as a concept.
          </div>
          <div data-r className="mt-8 hidden flex-col gap-3 lg:flex">
            <ModeSwitch />
            <p className="max-w-[46ch] text-[13px] leading-relaxed text-slate">{mode.description}</p>
          </div>
        </div>

        <div data-hero-stage className="relative min-h-[40svh] lg:col-span-6 lg:min-h-0">
          <DragZone />
        </div>
      </div>
      <div className="container-x hidden shrink-0 items-end justify-between gap-4 pb-6 pt-4 lg:flex">
        <p className="max-w-md text-[12.5px] leading-relaxed text-mist">
          ARC One is in development. The model and its interface are concepts. Features, specifications and availability are subject to change following engineering verification and testing.
        </p>
        <div className="pointer-events-none flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-navy/10 bg-white/70 px-3 py-1.5 text-[12px] text-navy/70 backdrop-blur-sm">
          <MousePointer2 size={13} strokeWidth={1.8} />
          Drag to rotate, click the device to change mode
        </div>
      </div>
    </section>
  );
}
