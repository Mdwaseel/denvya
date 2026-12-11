import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DESKTOP, MOBILE, drag, pose, type Pose } from "@/lib/pose";
import { MODES } from "@/lib/modes";
import { useDevice } from "@/lib/device-context";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power2.inOut";
const KEYS = ["x", "y", "rx", "ry", "s"] as const;

/**
 * One move of the model, mapped onto a slice [p0, p1] of a ScrollTrigger's progress.
 * The pose is derived from these every frame instead of being written by tweens, so a
 * ScrollTrigger refresh or a re-rendered timeline can never leave the model in a stale pose.
 */
type Move = { st: ScrollTrigger; p0: number; p1: number; from: Pose; to: Pose; ease: (t: number) => number };

/**
 * On phones the hero reserves a block under the copy for the device. Fit the model into that block
 * whatever the viewport height, so it never sits on top of the buttons on a short screen.
 * The camera shows 5.685 world units of height; the model spans 2.85 units below and 2.3 above its origin.
 */
function mobileHeroPose(): Pose {
  const area = document.querySelector<HTMLElement>("[data-hero-stage]");
  const base = MOBILE.hero;
  if (!area) return base;
  const r = area.getBoundingClientRect();
  const unit = 5.685 / window.innerHeight;
  const s = gsap.utils.clamp(0.28, 0.5, (0.84 * r.height * unit) / 5.15);
  const centerPx = r.top + window.scrollY + r.height / 2;
  const y = (window.innerHeight / 2 - centerPx) * unit + 0.275 * s;
  return { ...base, y, s };
}

/**
 * Drives the model through the page. Every section with data-pose="<key>" moves the model into
 * that pose as it scrolls into view. Pinned sections map their own moves onto their pin progress.
 */
export function useChoreography() {
  const { setModeIndex, setPercentOverride } = useDevice();

  useEffect(() => {
    if (import.meta.env.DEV) (window as unknown as { ST: typeof ScrollTrigger; pose: typeof pose }).ST = ScrollTrigger;
    if (import.meta.env.DEV) (window as unknown as { ST: typeof ScrollTrigger; pose: typeof pose }).pose = pose;
    const mm = gsap.matchMedia();
    const moves: Move[] = [];
    const target: Pose = { ...pose };
    if (import.meta.env.DEV) (window as unknown as { poseTarget: Pose }).poseTarget = target;

    // every tick: walk the moves in page order, the last one that has started wins, then ease the
    // live pose towards it so the model glides between poses even when the scroll jumps
    const tick = (_t: number, dtMs: number) => {
      let base: Pose | null = null;
      for (const m of moves) {
        const p = (m.st.progress - m.p0) / (m.p1 - m.p0);
        if (p <= 0) continue;
        const e = m.ease(Math.min(1, p));
        base = base ?? ({} as Pose);
        for (const k of KEYS) base[k] = m.from[k] + (m.to[k] - m.from[k]) * e;
      }
      if (base) Object.assign(target, base);
      const f = 1 - Math.exp(-(dtMs / 1000) * 5.5);
      for (const k of KEYS) pose[k] += (target[k] - pose[k]) * f;
    };

    mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (ctx) => {
      const desktop = ctx.conditions?.desktop ?? true;
      const P: Record<string, Pose> = desktop ? DESKTOP : { ...MOBILE, hero: mobileHeroPose() };
      const to = (key: string): Pose => ({ ...P[key] });
      const inOut = gsap.parseEase(EASE);
      const linear = (t: number) => t;
      moves.length = 0;
      Object.assign(target, to("hero")); // the live pose eases towards this, so a rebuild never snaps

      const segment = (trigger: Element, start: string, end: string, from: Pose, dest: Pose) =>
        moves.push({ st: ScrollTrigger.create({ trigger, start, end }), p0: 0, p1: 1, from, to: dest, ease: inOut });

      // hero: drag allowed only while it is on screen, headline drifts away
      ScrollTrigger.create({
        trigger: "#hero",
        start: "top top",
        end: "bottom 40%",
        onToggle: (self) => (drag.active = self.isActive),
      });
      gsap.to("[data-hero-copy]", {
        y: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom 30%", scrub: true },
      });

      // features: three focused looks at the device
      const features = document.querySelector<HTMLElement>("[data-features]");
      if (features) {
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]", features);
        const bars = gsap.utils.toArray<HTMLElement>("[data-bar]", features);
        if (desktop) {
          gsap.set(steps, { opacity: 0, y: 40 });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: features, start: "top top", end: "+=280%", pin: true, scrub: 1.2, anticipatePin: 1 },
          });
          const bullets = steps.map((step) => gsap.utils.toArray<HTMLElement>("[data-bullet]", step));
          gsap.set(bullets.flat(), { opacity: 0, x: -18 });
          // the first step waits until the device has crossed from the hero to the left
          tl.to(bars[0], { scaleX: 1, duration: 1, ease: "none" }, 0)
            .to(steps[0], { opacity: 1, y: 0, duration: 0.3 }, 0.55)
            .to(bullets[0], { opacity: 1, x: 0, duration: 0.25, stagger: 0.12 }, 0.7)
            .to(steps[0], { opacity: 0, y: -40, duration: 0.35 }, 0.95)
            .to(steps[1], { opacity: 1, y: 0, duration: 0.35 }, 1.25)
            .to(bullets[1], { opacity: 1, x: 0, duration: 0.25, stagger: 0.12 }, 1.45)
            .to(bars[1], { scaleX: 1, duration: 1, ease: "none" }, 1)
            .to(steps[1], { opacity: 0, y: -40, duration: 0.35 }, 1.95)
            .to(steps[2], { opacity: 1, y: 0, duration: 0.35 }, 2.25)
            .to(bullets[2], { opacity: 1, x: 0, duration: 0.25, stagger: 0.12 }, 2.45)
            .to(bars[2], { scaleX: 1, duration: 1, ease: "none" }, 2)
            .to({}, { duration: 0.3 });
          const total = tl.duration();
          const st = tl.scrollTrigger!;
          const at = (a: number, b: number, from: string, dest: string) =>
            moves.push({ st, p0: a / total, p1: b / total, from: to(from), to: to(dest), ease: inOut });
          at(0, 0.8, "hero", "f1");
          at(1, 1.8, "f1", "f2");
          at(2, 2.8, "f2", "f3");
        } else {
          steps.forEach((step, i) => {
            segment(step, "top 85%", "top 25%", to(i === 0 ? "hero" : `f${i}`), to(`f${i + 1}`));
            const list = step.querySelector("[data-bullets]");
            if (list) gsap.from(list.children, { opacity: 0, x: -18, duration: 0.6, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: list, start: "top 85%" } });
          });
        }
      }

      // modes: scrolling steps through the five routines
      const modes = document.querySelector<HTMLElement>("[data-modes]");
      if (modes) {
        const n = MODES.length;
        if (desktop) {
          ScrollTrigger.create({
            trigger: modes,
            start: "top top",
            end: `+=${n * 70}%`,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => setModeIndex(Math.min(n - 1, Math.floor(self.progress * n))),
          });
        } else {
          gsap.utils.toArray<HTMLElement>("[data-mode-item]", modes).forEach((el, i) => {
            ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 60%", onToggle: (s) => s.isActive && setModeIndex(i) });
          });
        }
      }

      // technology: cards slide sideways while the model turns a full circle
      const tech = document.querySelector<HTMLElement>("[data-tech]");
      const track = tech?.querySelector<HTMLElement>("[data-track]");
      let techSpin: ScrollTrigger | null = null;
      if (tech && track) {
        if (desktop) {
          const dist = () => Math.max(0, track.offsetLeft + track.scrollWidth - window.innerWidth + 64);
          const tween = gsap.to(track, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: { trigger: tech, start: "top top", end: () => `+=${dist() + 400}`, pin: true, scrub: 1.2, anticipatePin: 1, invalidateOnRefresh: true },
          });
          techSpin = tween.scrollTrigger!;
        } else {
          techSpin = ScrollTrigger.create({ trigger: tech, start: "top 60%", end: "bottom top" });
        }
      }

      // connect: the display counts up to the routine's figure as the screen close-up arrives
      const connect = document.querySelector<HTMLElement>("#connect");
      if (connect) {
        ScrollTrigger.create({
          trigger: connect,
          start: "top 80%",
          end: "top 15%",
          onUpdate: (self) => setPercentOverride(Math.round(self.progress * 98)),
          onLeave: () => setPercentOverride(null),
          onLeaveBack: () => setPercentOverride(null),
        });
      }

      // product image reveal and parallax
      const product = document.querySelector<HTMLElement>("[data-product]");
      const frame = product?.querySelector<HTMLElement>("[data-frame]");
      if (product && frame) {
        gsap.fromTo(
          frame,
          { clipPath: "inset(14% 12% 14% 12% round 28px)", scale: 1.06 },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1, ease: "none", scrollTrigger: { trigger: product, start: "top 85%", end: "top 20%", scrub: 0.8 } },
        );
        gsap.to(frame.querySelector("img"), { yPercent: 10, ease: "none", scrollTrigger: { trigger: product, start: "top bottom", end: "bottom top", scrub: true } });
      }

      // phone parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax || 60);
        gsap.fromTo(el, { y: amt }, { y: -amt, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // vertical guide lines draw in as the reader moves down them
      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 70%", scrub: 0.4 } });
      });

      // every data-reveal block slides up as it enters
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });

      // generic poses: one explicit move per section, chained in page order so every move knows
      // exactly where the model comes from and scrolling back retraces the same path
      let prev: Pose = to("hero");
      document.querySelectorAll<HTMLElement>("[data-pose],[data-features]").forEach((el) => {
        if (el.hasAttribute("data-features")) {
          prev = to("f3");
          return;
        }
        const key = el.dataset.pose!;
        if (!P[key] || key === "hero") return;
        const dest = to(key);
        if (prev.ry - dest.ry > Math.PI) dest.ry += Math.PI * 2; // keep turning the short way after the full spin
        const same = KEYS.every((k) => Math.abs(dest[k] - prev[k]) < 1e-6);
        if (!same) segment(el, "top bottom", "top 25%", prev, dest);
        if (key === "technology" && techSpin) {
          const spun = { ...dest, ry: dest.ry + Math.PI * 2 };
          moves.push({ st: techSpin, p0: 0, p1: 1, from: dest, to: spun, ease: linear });
          prev = spun;
        } else {
          prev = dest;
        }
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        moves.length = 0;
        setPercentOverride(null);
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 600);
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [setModeIndex, setPercentOverride]);
}
