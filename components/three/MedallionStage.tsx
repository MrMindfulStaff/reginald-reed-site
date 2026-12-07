"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  AdaptiveDpr,
  Center,
  ContactShadows,
  Environment,
  Float,
  Html,
  Lightformer,
  PresentationControls,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";

const MODEL_URL = "/models/hr-medallion.glb";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[.28em] text-gold">
        Forging · {Math.round(progress)}%
      </div>
    </Html>
  );
}

function Medallion() {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MODEL_URL);

  useEffect(() => {
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat && "envMapIntensity" in mat) {
        mat.envMapIntensity = 1.6;
        mat.needsUpdate = true;
      }
    });
  }, [scene]);

  // A slow sway rather than a full spin, so the face of the medallion stays toward the viewer.
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = Math.sin(clock.elapsedTime * 0.45) * 0.55;
  });

  return (
    <group ref={group}>
      <Center>
        <primitive object={scene} scale={1.15} />
      </Center>
    </group>
  );
}

/**
 * The House Reed medallion: a flat crest forged into a PBR model, lit by an environment built
 * from brand-tinted light panels (no HDRI download). Renders only while on screen.
 */
export default function MedallionStage({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className}>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ position: [0, 0, 6], fov: 34 }}
      >
        <ambientLight intensity={0.15} />
        <spotLight position={[5, 8, 6]} angle={0.35} penumbra={1} intensity={120} color="#fff2d6" />
        <pointLight position={[-6, -2, -4]} intensity={36} color="#e8cf9f" />

        <Suspense fallback={<Loader />}>
          <PresentationControls global={false} snap rotation={[0, 0, 0]} polar={[-0.35, 0.35]} azimuth={[-0.8, 0.8]}>
            <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.5}>
              <Medallion />
            </Float>
          </PresentationControls>
          <ContactShadows position={[0, -1.9, 0]} opacity={0.5} scale={12} blur={2.6} far={4} color="#000000" />
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={2.2} color="#fff6e6" position={[0, 3, 4]} scale={[8, 6, 1]} />
            <Lightformer form="rect" intensity={2.4} color="#8fb3ff" position={[-5, 1, -2]} scale={[3, 8, 1]} />
            <Lightformer form="rect" intensity={1.4} color="#c9a46a" position={[5, -1, 2]} scale={[8, 5, 1]} />
            <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 4, -3]} scale={4} />
          </Environment>
        </Suspense>

        <EffectComposer>
          <Bloom mipmapBlur intensity={0.45} luminanceThreshold={0.82} luminanceSmoothing={0.3} />
        </EffectComposer>
        <AdaptiveDpr pixelated />
      </Canvas>
    </div>
  );
}
