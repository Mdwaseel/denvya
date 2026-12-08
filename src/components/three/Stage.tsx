import { Suspense, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import ArcOneModel from "./ArcOneModel";
import { drag, pose } from "@/lib/pose";

function Rig({ portal }: { portal: RefObject<HTMLDivElement | null> }) {
  const pivot = useRef<THREE.Group>(null!);
  const { pointer } = useThree();
  const sway = useRef({ rx: 0, ry: 0 });

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const k = Math.min(1, dt * 4);
    // cursor parallax, light touch
    sway.current.ry += (pointer.x * 0.18 - sway.current.ry) * k;
    sway.current.rx += (-pointer.y * 0.08 - sway.current.rx) * k;
    // drag offset decays once the hero is gone
    if (!drag.active) {
      drag.ry += (0 - drag.ry) * Math.min(1, dt * 2.5);
      drag.rx += (0 - drag.rx) * Math.min(1, dt * 2.5);
    }
    const g = pivot.current;
    g.position.set(pose.x, pose.y, 0);
    g.scale.setScalar(pose.s);
    g.rotation.set(pose.rx + sway.current.rx + drag.rx, pose.ry + sway.current.ry + drag.ry + Math.sin(t * 0.35) * 0.1, 0);
  });

  return (
    <group ref={pivot}>
      <ArcOneModel portal={portal} />
    </group>
  );
}

export default function Stage({ eventSource }: { eventSource: RefObject<HTMLDivElement | null> }) {
  const portal = useRef<HTMLDivElement>(null);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 lg:z-20" aria-hidden>
      {/* the device display is portalled here so it stays above the page content */}
      <div ref={portal} className="pointer-events-none absolute inset-0" />
      <Canvas
        dpr={[1, 1.8]}
        camera={{ fov: 28, position: [0, 0, 11.4], near: 0.1, far: 60 }}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        style={{ background: "transparent" }}
        eventSource={eventSource as RefObject<HTMLDivElement>}
        eventPrefix="client"
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 6, 6]} intensity={1.6} color="#fff4e6" />
          <directionalLight position={[-6, 3, 2]} intensity={0.7} color="#dbeeff" />
          <directionalLight position={[0, 4, -6]} intensity={1.2} color="#ffffff" />
          <Environment resolution={256} frames={1}>
            <mesh scale={60}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshBasicMaterial color="#9c8f7c" side={THREE.BackSide} />
            </mesh>
            <Lightformer intensity={2.2} form="rect" position={[0, 6, 2]} scale={[12, 6, 1]} rotation-x={Math.PI / 2} color="#fff7ec" />
            <Lightformer intensity={1.2} form="rect" position={[-7, 2, 3]} scale={[3, 10, 1]} rotation-y={Math.PI / 2} color="#e8f3ff" />
            <Lightformer intensity={1.6} form="rect" position={[7, 1, 2]} scale={[3, 10, 1]} rotation-y={-Math.PI / 2} color="#ffe9cf" />
            <Lightformer intensity={0.6} form="circle" position={[0, -4, 5]} scale={[6, 6, 1]} color="#f7f5f0" />
          </Environment>
          <Rig portal={portal} />
        </Suspense>
      </Canvas>
    </div>
  );
}
