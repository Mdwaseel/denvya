import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Decal, Html, useCursor, useTexture } from "@react-three/drei";
import { useDevice } from "@/lib/device-context";
import { asset } from "@/lib/utils";
import { OffsetCurve, UCurve, bandShape, glowTexture, handleProfile, ribTexture, roundedRectTexture, stadiumShape } from "./geometry";
import DeviceScreen from "./DeviceScreen";

const CHAMPAGNE = "#d9c4a0";

// handle
const HANDLE_R = 0.72;
const HANDLE_Z = 0.72; // front-to-back flattening
// mouthpiece channel
const U_W = 0.78; // arch half width (centreline)
const U_H = 0.38; // straight arm length
const U_TILT = -0.5;
const CH = 0.28; // channel half width
const TW = 0.06; // wall thickness
const WALL_H = 0.5;
const INNER_H = 0.42;
const FLOOR_T = 0.08;
const STATIONS = 60;
const ARCH_BOTTOM = -(U_W + CH + TW);

// neck: two short stems rise from the handle shoulders in a V and the arch floor sits directly on them
const STEM_LEN = 0.46;
const STEM_BASE = new THREE.Vector3(0.24, 1.42, 0.0);
const STEM_DIR = new THREE.Vector3(0.4, 0.92, 0.12).normalize();
const STEM_TOP = STEM_BASE.clone().addScaledVector(STEM_DIR, STEM_LEN);
// the point on the arch underside (mouthpiece space) that lands on the stem tops
const MOUNT_LOCAL = new THREE.Vector3(0, ARCH_BOTTOM + 0.12, -0.02);
const MOUNT_WORLD = MOUNT_LOCAL.clone().applyEuler(new THREE.Euler(U_TILT, 0, 0));
const U_Y = STEM_TOP.y - MOUNT_WORLD.y;
const U_Z = STEM_TOP.z - MOUNT_WORLD.z;

type Props = { interactive?: boolean; portal?: RefObject<HTMLDivElement | null> };

export default function ArcOneModel({ interactive = true, portal }: Props) {
  const { mode, cycleMode, name, percentOverride } = useDevice();
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && interactive);

  const bodyRef = useRef<THREE.Mesh>(null!);
  const ledRef = useRef<THREE.InstancedMesh>(null!);
  const tuftRef = useRef<THREE.InstancedMesh>(null!);
  const tuftMat = useRef<THREE.MeshStandardMaterial>(null!);
  const silicone = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f7f3ec",
        transmission: 0.42,
        thickness: 0.4,
        roughness: 0.6,
        ior: 1.4,
        clearcoat: 0.3,
        clearcoatRoughness: 0.5,
        attenuationColor: new THREE.Color("#ffd8ae"),
        attenuationDistance: 0.8,
        envMapIntensity: 0.4,
      }),
    [],
  );
  const group = useRef<THREE.Group>(null!);
  const screenEl = useRef<HTMLDivElement>(null);
  const screenAnchor = useRef<THREE.Group>(null!);

  const logo = useTexture(asset("brand/logo-decal.png"));
  logo.colorSpace = THREE.SRGBColorSpace;
  logo.anisotropy = 8;

  const handleGeo = useMemo(() => new THREE.LatheGeometry(handleProfile(HANDLE_R, -1.6, 1.5, 0.4, 0.09), 96), []);
  const screenMask = useMemo(() => roundedRectTexture(), []);
  const ribs = useMemo(() => ribTexture(), []);
  const glow = useMemo(() => glowTexture(), []);
  const glowMat = useMemo(
    () => new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0.3 }),
    [glow],
  );
  const curve = useMemo(() => new UCurve(U_W, U_H), []);

  // channel geometry: outer wall, inner wall and floor are three extrusions of U-shaped bands
  const extrude = (shape: THREE.Shape, depth: number) =>
    new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2, curveSegments: 8 });
  const outerWallGeo = useMemo(() => extrude(bandShape(curve, CH + TW, CH), WALL_H), [curve]);
  const innerWallGeo = useMemo(() => extrude(bandShape(curve, -CH, -CH - TW), INNER_H), [curve]);
  const floorGeo = useMemo(() => extrude(bandShape(curve, CH + TW, -CH - TW), FLOOR_T), [curve]);
  const lipGeos = useMemo(
    () => [
      new THREE.TubeGeometry(new OffsetCurve(curve, CH + TW / 2, WALL_H), 96, TW / 2 + 0.012, 12, false),
      new THREE.TubeGeometry(new OffsetCurve(curve, -CH - TW / 2, INNER_H), 96, TW / 2 + 0.012, 12, false),
    ],
    [curve],
  );
  const gripGeo = useMemo(() => new THREE.ExtrudeGeometry(stadiumShape(0.22, 1.35), { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 16 }), []);

  const stations = useMemo(() => {
    const out: { p: THREE.Vector3; n: THREE.Vector3 }[] = [];
    for (let i = 0; i < STATIONS; i++) {
      const t = 0.03 + (i / (STATIONS - 1)) * 0.94;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      out.push({ p, n: new THREE.Vector3(tan.y, -tan.x, 0).normalize() });
    }
    return out;
  }, [curve]);

  // tuft layout: fine blades in three staggered rows on each wall and four on the floor, with slight jitter
  const tuftLayout = useMemo(() => {
    const items: { pos: THREE.Vector3; dir: THREE.Vector3; len: number }[] = [];
    const up = new THREE.Vector3(0, 0, 1);
    const jitter = (k: number) => (Math.sin(k * 12.9898) * 43758.5453) % 1;
    stations.forEach((st, i) => {
      const inward = st.n.clone().negate();
      const wallZ = i % 2 ? [0.14, 0.27, 0.4] : [0.2, 0.33, 0.46];
      const innerZ = i % 2 ? [0.13, 0.25, 0.37] : [0.19, 0.31];
      wallZ.forEach((z, r) => items.push({ pos: st.p.clone().addScaledVector(st.n, CH).setZ(z), dir: inward.clone().setZ(0.12 * jitter(i + r)).normalize(), len: 0.2 + 0.04 * jitter(i * 3 + r) }));
      innerZ.forEach((z, r) => items.push({ pos: st.p.clone().addScaledVector(st.n, -CH).setZ(z), dir: st.n.clone().setZ(0.12 * jitter(i + r + 7)).normalize(), len: 0.2 + 0.04 * jitter(i * 5 + r) }));
      const offs = i % 2 ? [-0.21, -0.07, 0.07, 0.21] : [-0.14, 0, 0.14];
      offs.forEach((o, r) => items.push({ pos: st.p.clone().addScaledVector(st.n, o).setZ(FLOOR_T), dir: up.clone().addScaledVector(st.n, 0.06 * jitter(i + r + 3)).normalize(), len: 0.27 + 0.05 * jitter(i * 7 + r) }));
    });
    return items;
  }, [stations]);

  const ledLayout = useMemo(() => {
    const items: THREE.Vector3[] = [];
    stations.forEach((st, i) => {
      if (i % 2) return;
      for (const o of [-0.2, 0.2]) items.push(st.p.clone().addScaledVector(st.n, o).setZ(FLOOR_T + 0.06));
    });
    return items;
  }, [stations]);

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const s = new THREE.Vector3();
    tuftLayout.forEach((t, i) => {
      q.setFromUnitVectors(yAxis, t.dir);
      s.set(1, t.len / 0.2, 1);
      m.compose(t.pos.clone().addScaledVector(t.dir, t.len / 2), q, s);
      tuftRef.current.setMatrixAt(i, m);
    });
    tuftRef.current.instanceMatrix.needsUpdate = true;
    const standUp = new THREE.Quaternion().setFromUnitVectors(yAxis, new THREE.Vector3(0, 0, 1));
    ledLayout.forEach((p, i) => {
      m.compose(p, standUp, new THREE.Vector3(1, 1, 1));
      ledRef.current.setMatrixAt(i, m);
      ledRef.current.setColorAt(i, new THREE.Color(mode.led));
    });
    ledRef.current.instanceMatrix.needsUpdate = true;
    if (ledRef.current.instanceColor) ledRef.current.instanceColor.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tuftLayout, ledLayout]);

  const stems = useMemo(
    () =>
      [-1, 1].map((side) => {
        const a = STEM_BASE.clone().setX(side * STEM_BASE.x);
        const b = STEM_TOP.clone().setX(side * STEM_TOP.x);
        const dir = b.clone().sub(a);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        const at = (t: number) => a.clone().lerp(b, t);
        return { a, b, at, len: dir.length(), q };
      }),
    [],
  );

  const current = useRef(new THREE.Color(mode.led));
  const target = useRef(new THREE.Color(mode.led));
  useEffect(() => {
    target.current.set(mode.led);
  }, [mode.led]);

  const tmp = useMemo(() => new THREE.Color(), []);
  const v1 = useMemo(() => new THREE.Vector3(), []);
  const v2 = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    current.current.lerp(target.current, Math.min(1, dt * 3));
    const base = current.current;
    const night = mode.id === "night";

    const led = ledRef.current;
    for (let i = 0; i < ledLayout.length; i++) {
      const station = Math.floor(i / 2);
      const wave = 0.6 + 0.25 * Math.sin(t * 2.4 - station * 0.4);
      tmp.copy(base).multiplyScalar(wave * (night ? 0.6 : 1));
      led.setColorAt(i, tmp);
    }
    if (led.instanceColor) led.instanceColor.needsUpdate = true;

    glowMat.color.copy(base);
    glowMat.opacity = (night ? 0.16 : 0.3) + 0.05 * Math.sin(t * 2.4);
    tuftMat.current.emissive.copy(base).multiplyScalar(night ? 0.2 : 0.3);
    silicone.emissive.copy(base).multiplyScalar(night ? 0.05 : 0.08);

    if (screenAnchor.current && screenEl.current) {
      screenAnchor.current.getWorldDirection(v1);
      screenAnchor.current.getWorldPosition(v2);
      v2.subVectors(state.camera.position, v2).normalize();
      screenEl.current.style.opacity = v1.dot(v2) > 0.45 ? "1" : "0";
    }

    if (group.current) {
      group.current.position.y = -1.25 + Math.sin(t * 0.9) * 0.05;
      group.current.rotation.z = Math.sin(t * 0.6) * 0.012;
    }
  });

  const gold = <meshPhysicalMaterial color="#e9d6b0" metalness={0.92} roughness={0.2} clearcoat={0.5} envMapIntensity={1.3} />;
  const chrome = <meshPhysicalMaterial color="#e6e6ea" metalness={1} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={1.6} />;

  return (
    <group
      ref={group}
      position={[0, -1.25, 0]}
      onPointerOver={() => interactive && setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        if (!interactive) return;
        const el = e.nativeEvent.target as HTMLElement | null;
        if (el?.closest?.("a,button,input,label,textarea,select")) return;
        e.stopPropagation();
        cycleMode();
      }}
    >
      {/* handle */}
      <mesh ref={bodyRef} geometry={handleGeo} scale={[1, 1, HANDLE_Z]}>
        <meshPhysicalMaterial color={CHAMPAGNE} metalness={0.85} roughness={0.3} clearcoat={0.6} clearcoatRoughness={0.25} envMapIntensity={1.1} />
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.69, 0.715, 1.18, 48, 1, true, -0.44, 0.88]} />
          <meshPhysicalMaterial color="#07080c" roughness={0.12} metalness={0.15} clearcoat={1} clearcoatRoughness={0.08} alphaMap={screenMask} transparent alphaTest={0.5} />
        </mesh>
        <Decal position={[0, -0.66, 0.7]} rotation={[0, 0, 0]} scale={[0.9, 0.9, 0.7]} map={logo} polygonOffsetFactor={-4} />
      </mesh>

      {/* textured side grips */}
      {[-1, 1].map((side) => (
        <mesh key={side} geometry={gripGeo} position={[side * 0.672, 0.0, 0]} rotation={[0, (side * Math.PI) / 2, 0]}>
          <meshPhysicalMaterial color="#cdb791" metalness={0.55} roughness={0.62} bumpMap={ribs} bumpScale={0.012} clearcoat={0.2} />
        </mesh>
      ))}

      {/* live display */}
      <group ref={screenAnchor} position={[0, 0.45, 0.5]}>
        <Html transform scale={0.164} zIndexRange={[5, 0]} portal={portal as RefObject<HTMLElement>} style={{ pointerEvents: "none" }}>
          <div ref={screenEl} style={{ transition: "opacity 0.25s" }}>
            <DeviceScreen mode={mode} name={name} dim={mode.id === "night"} percent={percentOverride} />
          </div>
        </Html>
      </group>

      {/* base ring */}
      <mesh position={[0, -1.3, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, HANDLE_Z, 1]}>
        <torusGeometry args={[0.705, 0.018, 12, 96]} />
        {gold}
      </mesh>

      {/* neck: short champagne stems with a flared base, a polished ring and a ball joint into the arch */}
      {stems.map((st, i) => (
        <group key={i}>
          <mesh position={st.at(0.5)} quaternion={st.q}>
            <cylinderGeometry args={[0.082, 0.096, st.len, 32]} />
            {gold}
          </mesh>
          <mesh position={st.at(0.1)} quaternion={st.q}>
            <cylinderGeometry args={[0.1, 0.165, 0.11, 32]} />
            {gold}
          </mesh>
          <mesh position={st.at(0.74)} quaternion={st.q}>
            <cylinderGeometry args={[0.108, 0.108, 0.1, 32]} />
            {chrome}
          </mesh>
          <mesh position={st.at(0.64)} quaternion={st.q}>
            <cylinderGeometry args={[0.095, 0.095, 0.035, 32]} />
            <meshStandardMaterial color="#2a2622" metalness={0.6} roughness={0.5} />
          </mesh>
          <mesh position={st.at(0.98)}>
            <sphereGeometry args={[0.105, 24, 24]} />
            {chrome}
          </mesh>
        </group>
      ))}

      {/* mouthpiece: translucent channel with bristles and LEDs */}
      <group position={[0, U_Y, U_Z]} rotation={[U_TILT, 0, 0]}>
        {[outerWallGeo, innerWallGeo, floorGeo, ...lipGeos].map((g, i) => (
          <mesh key={i} geometry={g} material={silicone} />
        ))}

        <instancedMesh ref={tuftRef} args={[undefined, undefined, tuftLayout.length]}>
          <boxGeometry args={[0.026, 0.2, 0.012]} />
          <meshStandardMaterial ref={tuftMat} color="#fdfaf5" roughness={0.9} emissive="#000000" />
        </instancedMesh>

        <instancedMesh ref={ledRef} args={[undefined, undefined, ledLayout.length]}>
          <capsuleGeometry args={[0.036, 0.08, 4, 12]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>

        {ledLayout.map((p, i) => (
          <sprite key={i} position={[p.x, p.y, p.z + 0.1]} scale={[0.48, 0.48, 1]} material={glowMat} />
        ))}
      </group>
    </group>
  );
}
