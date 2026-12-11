export type Pose = { x: number; y: number; rx: number; ry: number; s: number };

/** Live pose of the model. GSAP tweens these numbers, the Rig reads them every frame. */
export const pose: Pose = { x: 2.2, y: 0, rx: 0, ry: -0.3, s: 0.86 };

/** Extra rotation from dragging in the hero; decays back to zero after the hero. */
export const drag = { ry: 0, rx: 0, active: true };

export const DESKTOP: Record<string, Pose> = {
  hero: { x: 2.2, y: 0, rx: 0, ry: -0.3, s: 0.86 },
  f1: { x: -1.9, y: 0.1, rx: 0, ry: -0.25, s: 1.0 },
  f2: { x: -1.9, y: -2.6, rx: 0.55, ry: 0, s: 1.45 },
  f3: { x: -1.8, y: 0.1, rx: 0, ry: 0.8, s: 1.0 },
  connect: { x: -2.85, y: 1.35, rx: 0.02, ry: 0.1, s: 1.75 },
  modes: { x: 1.9, y: -0.6, rx: 0.22, ry: -0.15, s: 1.1 },
  offRight: { x: 8.5, y: 0, rx: 0, ry: 0.4, s: 0.8 },
  offLeft: { x: -8.5, y: 0, rx: 0, ry: -0.4, s: 0.8 },
  technology: { x: -3.3, y: -0.2, rx: 0.05, ry: -0.3, s: 0.78 },
  science: { x: 3.4, y: -0.2, rx: 0, ry: 0.4, s: 0.72 },
  waitlist: { x: 2.6, y: -0.2, rx: 0, ry: 0.25, s: 0.95 },
};

export const MOBILE: Record<string, Pose> = {
  hero: { x: 0, y: -1.78, rx: 0, ry: -0.3, s: 0.4 },
  f1: { x: 0, y: 1.25, rx: 0, ry: -0.25, s: 0.58 },
  f2: { x: 0, y: -0.2, rx: 0.55, ry: 0, s: 1.0 },
  f3: { x: 0, y: 1.25, rx: 0, ry: 0.8, s: 0.58 },
  connect: { x: -6, y: 0, rx: 0, ry: -0.4, s: 0.5 },
  modes: { x: 0, y: 1.6, rx: 0.22, ry: -0.15, s: 0.46 },
  offRight: { x: 6, y: 0, rx: 0, ry: 0.4, s: 0.5 },
  offLeft: { x: -6, y: 0, rx: 0, ry: -0.4, s: 0.5 },
  technology: { x: 0, y: 1.6, rx: 0.05, ry: -0.3, s: 0.5 },
  science: { x: 6, y: 0, rx: 0, ry: 0.4, s: 0.5 },
  waitlist: { x: 0, y: 1.5, rx: 0, ry: 0.25, s: 0.55 },
};
