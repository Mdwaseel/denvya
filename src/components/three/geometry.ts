import * as THREE from "three";

/** A flat U path in the XY plane: left arm down, semicircle through the bottom, right arm up. */
export class UCurve extends THREE.Curve<THREE.Vector3> {
  constructor(public w: number, public h: number) {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const arm = this.h;
    const arc = Math.PI * this.w;
    const s = t * (2 * arm + arc);
    if (s < arm) return target.set(-this.w, this.h - s, 0);
    if (s < arm + arc) {
      const a = Math.PI + (s - arm) / this.w;
      return target.set(Math.cos(a) * this.w, Math.sin(a) * this.w, 0);
    }
    return target.set(this.w, s - arm - arc, 0);
  }
}

/** The U path shifted sideways by `offset` (positive = outward) and lifted to height z. */
export class OffsetCurve extends THREE.Curve<THREE.Vector3> {
  constructor(public base: THREE.Curve<THREE.Vector3>, public offset: number, public z: number) {
    super();
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const p = this.base.getPointAt(t);
    const tan = this.base.getTangentAt(t);
    return target.set(p.x + tan.y * this.offset, p.y - tan.x * this.offset, this.z);
  }
}

/** Tapered capsule profile for the handle, revolved around Y. */
export function handleProfile(R = 0.62, yBottom = -1.6, yTop = 1.5, fillet = 0.36, taper = 0.1) {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, yBottom)];
  for (let i = 0; i <= 12; i++) {
    const a = -Math.PI / 2 + (i / 12) * (Math.PI / 2);
    pts.push(new THREE.Vector2(R - fillet + Math.cos(a) * fillet, yBottom + fillet + Math.sin(a) * fillet));
  }
  const y0 = yBottom + fillet;
  const y1 = yTop - fillet;
  for (let i = 1; i <= 24; i++) {
    const t = i / 24;
    pts.push(new THREE.Vector2(R - taper * t * t, y0 + t * (y1 - y0)));
  }
  const Rt = R - taper;
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Rt - fillet + Math.cos(a) * fillet, y1 + Math.sin(a) * fillet));
  }
  pts.push(new THREE.Vector2(0, yTop));
  return pts;
}

/** Rounded-rectangle alpha mask used to shape the curved display. */
export function roundedRectTexture(w = 256, h = 512, radius = 96, inset = 0.1) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  const x = w * inset;
  const y = h * (inset * 0.5);
  const rw = w - 2 * x;
  const rh = h - 2 * y;
  const r = Math.min(radius, rw / 2, rh / 2);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + rw, y, x + rw, y + rh, r);
  ctx.arcTo(x + rw, y + rh, x, y + rh, r);
  ctx.arcTo(x, y + rh, x, y, r);
  ctx.arcTo(x, y, x + rw, y, r);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

/** Soft radial sprite for LED glow. */
export function glowTexture(size = 128) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.55)");
  g.addColorStop(0.6, "rgba(255,255,255,0.12)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

/** Closed band between two offsets of a planar curve, used to build the channel walls and floor. */
export function bandShape(curve: THREE.Curve<THREE.Vector3>, a: number, b: number, n = 64) {
  const A: THREE.Vector2[] = [];
  const B: THREE.Vector2[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const nx = tan.y;
    const ny = -tan.x;
    A.push(new THREE.Vector2(p.x + nx * a, p.y + ny * a));
    B.push(new THREE.Vector2(p.x + nx * b, p.y + ny * b));
  }
  const shape = new THREE.Shape();
  shape.moveTo(A[0].x, A[0].y);
  for (let i = 1; i < A.length; i++) shape.lineTo(A[i].x, A[i].y);
  for (let i = B.length - 1; i >= 0; i--) shape.lineTo(B[i].x, B[i].y);
  shape.closePath();
  return shape;
}

/** Stadium outline for the side grip pads. */
export function stadiumShape(w: number, h: number) {
  const r = w / 2;
  const s = new THREE.Shape();
  s.moveTo(-r, -h / 2 + r);
  s.lineTo(-r, h / 2 - r);
  s.absarc(0, h / 2 - r, r, Math.PI, 0, true);
  s.lineTo(r, -h / 2 + r);
  s.absarc(0, -h / 2 + r, r, 0, Math.PI, true);
  s.closePath();
  return s;
}

/** Fine diagonal ribbing for the grip pads, used as a bump map. */
export function ribTexture(w = 256, h = 1024) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  for (let y = -w; y < h + w; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y - w * 0.35);
    ctx.stroke();
  }
  ctx.strokeStyle = "#303030";
  for (let y = -w + 7; y < h + w; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y - w * 0.35);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  return tex;
}
