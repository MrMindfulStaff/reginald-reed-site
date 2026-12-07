"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PresentationControls } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

/**
 * The Mindful Companies knot, built in code: four interlaced gold bands, the same
 * geometry as the logo (rings at north, east, south and west, each band carrying a
 * centre groove). A stream of light runs round it: people in, wages out, the loop.
 */

const R = 1; // ring radius (to band centre)
const W = 0.29; // band width
const T = 0.06; // half thickness
const D = 0.56; // ring centre offset from the knot centre
const LIFT = 0.1; // how far a band rises or dips at a crossing (> T, so bands never touch)
const CENTRES: [number, number][] = [
  [0, D],
  [D, 0],
  [0, -D],
  [-D, 0],
];

// band cross-section: [offset from the band's centre line, height], front face is +height
function bandProfile(): [number, number][] {
  const h = W / 2;
  const b = 0.026; // bevel
  const g = 0.032; // groove half-width
  const gd = 0.026; // groove depth
  return [
    [-h + b, -T],
    [h - b, -T],
    [h, -T + b],
    [h, T - b],
    [h - b, T],
    [g * 1.8, T],
    [g, T - gd * 0.55],
    [0, T - gd],
    [-g, T - gd * 0.55],
    [-g * 1.8, T],
    [-h + b, T],
    [-h, T - b],
    [-h, -T + b],
    [-h + b, -T],
  ];
}

const wrap = (a: number) => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

/**
 * Over/under for a true weave, like the logo: find where the rings cross, then give each
 * crossing an alternating "over" so every band goes over, under, over… round its loop.
 */
function weave(): { a: number; s: number }[][] {
  type X = { ring: number; other: number; a: number; id: number };
  const per: X[][] = CENTRES.map(() => []);
  let id = 0;
  for (let i = 0; i < CENTRES.length; i++)
    for (let j = i + 1; j < CENTRES.length; j++) {
      const [x1, y1] = CENTRES[i];
      const [x2, y2] = CENTRES[j];
      const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
      if (d >= 2 * R || d === 0) continue;
      const a = d / 2, hh = Math.sqrt(R * R - a * a);
      const mx = x1 + (dx * a) / d, my = y1 + (dy * a) / d;
      for (const sgn of [1, -1]) {
        const px = mx + (sgn * hh * -dy) / d, py = my + (sgn * hh * dx) / d;
        per[i].push({ ring: i, other: j, a: wrap(Math.atan2(py - y1, px - x1)), id });
        per[j].push({ ring: j, other: i, a: wrap(Math.atan2(py - y2, px - x2)), id });
        id++;
      }
    }
  per.forEach((l) => l.sort((p, q) => p.a - q.a));
  // over[id] = which ring is on top. Propagate alternation along each ring (BFS).
  const over = new Map<number, number>();
  const queue: number[] = [];
  const seed = per[0][0];
  over.set(seed.id, 0);
  queue.push(seed.id);
  while (queue.length) {
    const cid = queue.shift()!;
    const top = over.get(cid)!;
    for (let r = 0; r < per.length; r++) {
      const list = per[r];
      const k = list.findIndex((x) => x.id === cid);
      if (k < 0) continue;
      const mineOver = top === r;
      for (const nk of [(k + 1) % list.length, (k - 1 + list.length) % list.length]) {
        const n = list[nk];
        if (over.has(n.id)) continue;
        // next crossing along ring r must flip: if r was over here, r is under there
        over.set(n.id, mineOver ? n.other : r);
        queue.push(n.id);
      }
    }
  }
  return per.map((list, r) => list.map((x) => ({ a: x.a, s: over.get(x.id) === r ? 1 : -1 })));
}

/** height of ring r's band at angle a: eased between its crossings' over/under. */
function lift(cross: { a: number; s: number }[], a: number): number {
  if (!cross.length) return 0;
  const n = cross.length;
  for (let k = 0; k < n; k++) {
    const p = cross[k], q = cross[(k + 1) % n];
    const span = wrap(q.a - p.a) || 2 * Math.PI;
    const t = wrap(a - p.a) / span;
    if (t <= 1) {
      const e = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(Math.max(t, 0), 1));
      return LIFT * (p.s + (q.s - p.s) * e);
    }
  }
  return 0;
}

function ringGeometry(c: [number, number], cross: { a: number; s: number }[], seg = 420): THREE.BufferGeometry {
  const prof = bandProfile();
  const P = prof.length;
  const pos = new Float32Array(seg * P * 3);
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const z = lift(cross, a);
    for (let j = 0; j < P; j++) {
      const [off, h] = prof[j];
      const k = (i * P + j) * 3;
      pos[k] = c[0] + (R + off) * ca;
      pos[k + 1] = c[1] + (R + off) * sa;
      pos[k + 2] = z + h;
    }
  }
  const idx: number[] = [];
  for (let i = 0; i < seg; i++) {
    const i2 = (i + 1) % seg;
    for (let j = 0; j < P - 1; j++) {
      const a = i * P + j, b = i2 * P + j, c2 = i2 * P + j + 1, d = i * P + j + 1;
      idx.push(a, b, d, b, c2, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function Knot({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const geos = useMemo(() => {
    const w = weave();
    return CENTRES.map((c, r) => ringGeometry(c, w[r]));
  }, []);
  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#c9a46a"),
        metalness: 1,
        roughness: 0.24,
        clearcoat: 0.3,
        clearcoatRoughness: 0.3,
        envMapIntensity: 1.3,
        side: THREE.DoubleSide,
      }),
    []
  );

  const { pointer } = useThree();
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const s = scrollRef.current; // 0..1 through the hero
    const t = state.clock.elapsedTime;
    g.rotation.z += dt * 0.06;
    const tx = pointer.y * 0.28 + Math.sin(t * 0.4) * 0.06 + s * 0.9;
    const ty = pointer.x * 0.38 + Math.cos(t * 0.3) * 0.08 + s * 0.6;
    g.rotation.x += (tx - g.rotation.x) * 0.05;
    g.rotation.y += (ty - g.rotation.y) * 0.05;
    const sc = 1 + s * 0.3;
    g.scale.setScalar(g.scale.x + (sc - g.scale.x) * 0.08);
  });

  return (
    <group ref={group}>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g} material={mat} />
      ))}
    </group>
  );
}

const flowVert = /* glsl */ `
  uniform float uTime;
  uniform float uPixel;
  attribute float aT;
  attribute float aOff;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    float t = aT * 6.2831853 + uTime * (0.08 + aOff * 0.05);
    float r = 2.05 + sin(t * 3.0 + aOff * 20.0) * 0.08 + aOff * 0.35;
    vec3 p = vec3(cos(t) * r, sin(t) * r * 0.92, sin(t * 2.0 + aOff * 9.0) * 0.35);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixel * (6.0 / -mv.z);
    vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(t * 5.0 + aOff * 40.0));
  }
`;
const flowFrag = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(1.0, 0.84, 0.58) * 1.4, a * vAlpha);
  }
`;

function Flow({ count = 900 }: { count?: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { gl } = useThree();
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const aT = new Float32Array(count);
    const aOff = new Float32Array(count);
    const aSize = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      aT[i] = Math.random();
      aOff[i] = Math.random();
      aSize[i] = 0.6 + Math.random() * 1.6;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aT", new THREE.BufferAttribute(aT, 1));
    g.setAttribute("aOff", new THREE.BufferAttribute(aOff, 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(aSize, 1));
    return g;
  }, [count]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixel: { value: Math.min(gl.getPixelRatio(), 2) } }), [gl]);
  useFrame((_, dt) => {
    if (mat.current) mat.current.uniforms.uTime.value += dt;
  });
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        vertexShader={flowVert}
        fragmentShader={flowFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rig({ offsetX }: { offsetX: number }) {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(0, 0, size.width < 768 ? 7.4 : 6.2);
    cam.updateProjectionMatrix();
  }, [camera, size.width]);
  return <group position={[offsetX, 0, 0]} />;
}

export default function KnotScene({ className = "" }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [visible, setVisible] = useState(true);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    const onScroll = () => {
      const h = el.offsetHeight || window.innerHeight;
      scrollRef.current = Math.min(Math.max(window.scrollY / h, 0), 1);
    };
    const onResize = () => setWide(window.innerWidth >= 1024);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={wrap} className={className} aria-hidden>
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05, preserveDrawingBuffer: true }}
        camera={{ position: [0, 0, 6.2], fov: 35 }}
      >
        <Rig offsetX={0} />
        <group position={[wide ? 1.5 : 0, wide ? -0.02 : 0.05, 0]} scale={wide ? 0.74 : 0.85}>
          <PresentationControls global={false} cursor snap polar={[-0.5, 0.5]} azimuth={[-0.9, 0.9]} speed={1.4}>
            <Knot scrollRef={scrollRef} />
          </PresentationControls>
          <Flow />
        </group>
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.4} color="#fff3dc" position={[0, 3.5, 5]} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={1.6} color="#e8cf9f" position={[-6, 0, 2]} scale={[3, 10, 1]} />
          <Lightformer form="rect" intensity={0.9} color="#7f8fff" position={[6, -2, -3]} scale={[4, 8, 1]} />
          <Lightformer form="ring" intensity={2.2} color="#ffffff" position={[2, 4, -4]} scale={3} />
          <Lightformer form="rect" intensity={0.5} color="#ffffff" position={[0, -5, 2]} scale={[10, 2, 1]} />
        </Environment>
        <EffectComposer>
          <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.72} luminanceSmoothing={0.25} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
