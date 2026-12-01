"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type HeroDestination = {
  label: string;
  title: string;
  href: string;
  orbitIndex: number;
  phase: number;
  accent: string;
  metaLeft: [string, string];
  metaRight: [string, string];
};

const orbitalPaths = [
  { radius: 1.95, tilt: [1.16, 0.14, -0.1] as [number, number, number], speed: 0.075, color: "#55d6ff", opacity: 0.22 },
  { radius: 2.82, tilt: [1.24, -0.16, 0.08] as [number, number, number], speed: -0.052, color: "#9b8cff", opacity: 0.18 },
  { radius: 3.68, tilt: [1.12, 0.2, -0.14] as [number, number, number], speed: 0.036, color: "#7dd3fc", opacity: 0.14 },
];

const ambientRings = [
  { radius: 1.32, tilt: [1.2, -0.08, 0.08] as [number, number, number], opacity: 0.14, color: "#e2e8f0" },
  { radius: 4.45, tilt: [1.18, 0.06, -0.06] as [number, number, number], opacity: 0.08, color: "#55d6ff" },
];

const heroDestinations: HeroDestination[] = [
  {
    label: "About",
    title: "AI Data, QA & IT Ops",
    href: "#about",
    orbitIndex: 0,
    phase: 0.55,
    accent: "#55d6ff",
    metaLeft: ["Location", "Lalitpur, Nepal"],
    metaRight: ["Degree", "BSc CSIT"],
  },
  {
    label: "Skills",
    title: "Data & Network Stack",
    href: "#skills",
    orbitIndex: 0,
    phase: Math.PI + 0.55,
    accent: "#38bdf8",
    metaLeft: ["Core", "Annotation · QA"],
    metaRight: ["Infra", "Zyxel VPN · Python"],
  },
  {
    label: "Projects",
    title: "Bhansa Click",
    href: "#projects",
    orbitIndex: 1,
    phase: 1.15,
    accent: "#a78bfa",
    metaLeft: ["Stack", "React · Django · YOLO"],
    metaRight: ["Type", "AI Recipe App"],
  },
  {
    label: "Experience",
    title: "CloudFactory & Outsource Array",
    href: "#experience",
    orbitIndex: 1,
    phase: Math.PI + 1.15,
    accent: "#22d3ee",
    metaLeft: ["Current", "CloudFactory · QA"],
    metaRight: ["Prior", "Tech Supervisor"],
  },
  {
    label: "Education",
    title: "Tribhuvan University",
    href: "#education",
    orbitIndex: 2,
    phase: 0.35,
    accent: "#7dd3fc",
    metaLeft: ["Program", "BSc CSIT"],
    metaRight: ["Timeline", "2022 — 2026"],
  },
  {
    label: "Contact",
    title: "Get in Touch",
    href: "#contact",
    orbitIndex: 2,
    phase: Math.PI + 0.35,
    accent: "#c084fc",
    metaLeft: ["Email", "Direct & GitHub"],
    metaRight: ["Status", "Open to Connect"],
  },
];

function seededUnit(seed: number) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function createSoftGlowTexture() {
  if (typeof document === "undefined") return null;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.28, "rgba(255,255,255,0.55)");
  gradient.addColorStop(0.6, "rgba(255,255,255,0.14)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function ObsidianHub({ glowTexture }: { glowTexture: THREE.CanvasTexture | null }) {
  const hubGroup = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const dotShell = useRef<THREE.Points>(null);

  const shellDotGeometry = useMemo(() => {
    const count = 360;
    const positions = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - ((i + 0.5) / count) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const radius = 0.88;
      positions[i * 3] = Math.cos(theta) * r * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * r * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (hubGroup.current) {
      hubGroup.current.rotation.y += delta * 0.14;
      hubGroup.current.rotation.x = Math.sin(t * 0.35) * 0.1;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.24;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.18;
    if (dotShell.current) dotShell.current.rotation.y -= delta * 0.06;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.14}>
      <group ref={hubGroup}>
        {/* Liquid dark-chrome obsidian core */}
        <mesh>
          <sphereGeometry args={[0.58, 64, 64]} />
          <meshPhysicalMaterial
            color="#0b1120"
            emissive="#071b2e"
            emissiveIntensity={0.45}
            metalness={0.96}
            roughness={0.09}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={1}
            iridescenceIOR={1.42}
            iridescenceThicknessRange={[180, 560]}
            envMapIntensity={1.65}
          />
        </mesh>

        {/* Sculpted interlocking dark-metallic bezel ring */}
        <mesh rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[0.74, 0.042, 24, 128]} />
          <meshPhysicalMaterial
            color="#111a2e"
            metalness={0.95}
            roughness={0.12}
            clearcoat={1}
            iridescence={0.85}
            iridescenceIOR={1.35}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Subtle glowing inner halo */}
        {glowTexture && (
          <sprite scale={[2.3, 2.3, 1]}>
            <spriteMaterial
              map={glowTexture}
              color="#38bdf8"
              transparent
              opacity={0.14}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </sprite>
        )}

        {/* Precision dotted shell */}
        <points ref={dotShell} geometry={shellDotGeometry}>
          <pointsMaterial
            color="#bae6fd"
            size={0.016}
            sizeAttenuation
            transparent
            opacity={0.42}
            depthWrite={false}
          />
        </points>

        {/* Fine gyroscopic accent rings */}
        <mesh ref={ringA} rotation={[1.15, 0.35, 0]}>
          <torusGeometry args={[0.98, 0.006, 12, 140]} />
          <meshBasicMaterial color="#55d6ff" transparent opacity={0.55} />
        </mesh>
        <mesh ref={ringB} rotation={[0.52, -0.72, 0.38]}>
          <torusGeometry args={[1.14, 0.004, 12, 140]} />
          <meshBasicMaterial color="#9b8cff" transparent opacity={0.36} />
        </mesh>
      </group>
    </Float>
  );
}

function ConstellationCluster({
  seed,
  accent,
  hovered,
}: {
  seed: number;
  accent: string;
  hovered: boolean;
}) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const spokeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const dotMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const count = 44;
  const idleColor = useMemo(() => new THREE.Color("#94a3b8"), []);
  const activeColor = useMemo(() => new THREE.Color(accent), [accent]);
  const scratchColor = useMemo(() => new THREE.Color(), []);

  const { satellites, spokeGeometry } = useMemo(() => {
    const items: { pos: THREE.Vector3; scale: number }[] = [];
    const linePoints: THREE.Vector3[] = [];
    const origin = new THREE.Vector3(0, 0, 0);

    for (let i = 0; i < count; i += 1) {
      const angle = seededUnit(seed * 29 + i * 3.1) * Math.PI * 2;
      const ring = 0.16 + Math.pow(seededUnit(seed * 43 + i * 5.7), 0.72) * 0.44;
      const x = Math.cos(angle) * ring * 1.28;
      const y = Math.sin(angle) * ring * 0.88;
      const z = (seededUnit(seed * 71 + i * 7.3) - 0.5) * 0.16;
      const pos = new THREE.Vector3(x, y, z);
      const scale = 0.011 + seededUnit(seed * 89 + i * 2.3) * 0.018;
      items.push({ pos, scale });

      if (i % 2 === 0) {
        linePoints.push(origin, pos);
      }
    }

    return {
      satellites: items,
      spokeGeometry: new THREE.BufferGeometry().setFromPoints(linePoints),
    };
  }, [seed]);

  useEffect(() => {
    if (!instancedRef.current) return;
    const dummy = new THREE.Object3D();
    satellites.forEach((sat, idx) => {
      dummy.position.copy(sat.pos);
      dummy.scale.setScalar(sat.scale);
      dummy.updateMatrix();
      instancedRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    instancedRef.current.instanceMatrix.needsUpdate = true;
  }, [satellites]);

  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 9);
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * (hovered ? 0.28 : 0.1);
      const targetScale = hovered ? 1.24 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        speed,
      );
    }
    if (dotMatRef.current) {
      scratchColor.copy(hovered ? activeColor : idleColor);
      dotMatRef.current.color.lerp(scratchColor, speed);
      dotMatRef.current.opacity = THREE.MathUtils.lerp(
        dotMatRef.current.opacity,
        hovered ? 0.96 : 0.42,
        speed,
      );
    }
    if (spokeMatRef.current) {
      spokeMatRef.current.opacity = THREE.MathUtils.lerp(
        spokeMatRef.current.opacity,
        hovered ? 0.42 : 0.09,
        speed,
      );
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments geometry={spokeGeometry}>
        <lineBasicMaterial
          ref={spokeMatRef}
          color={accent}
          transparent
          opacity={0.09}
          depthWrite={false}
        />
      </lineSegments>
      <instancedMesh ref={instancedRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial
          ref={dotMatRef}
          color="#94a3b8"
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

function NavigationOrb({
  destination,
  radius,
  seed,
  glowTexture,
  onHoverChange,
}: {
  destination: HeroDestination;
  radius: number;
  seed: number;
  glowTexture: THREE.CanvasTexture | null;
  onHoverChange: (hovered: boolean) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const orbRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Sprite>(null);
  const tetherMatRef = useRef<THREE.LineBasicMaterial>(null);

  const pos = useMemo<[number, number, number]>(
    () => [Math.cos(destination.phase) * radius, Math.sin(destination.phase) * radius, 0],
    [destination.phase, radius],
  );

  const tetherGeometry = useMemo(() => {
    const start = new THREE.Vector3(0, 0, 0);
    const end = new THREE.Vector3(-pos[0], -pos[1], 0);
    return new THREE.BufferGeometry().setFromPoints([start, end]);
  }, [pos]);

  const handleHover = (state: boolean) => {
    setHovered(state);
    onHoverChange(state);
    if (typeof document !== "undefined") {
      document.body.style.cursor = state ? "pointer" : "auto";
    }
  };

  useFrame((_, delta) => {
    const k = Math.min(1, delta * 10);
    if (orbRef.current) {
      const target = hovered ? 1.42 : 1;
      orbRef.current.scale.lerp(new THREE.Vector3(target, target, target), k);
    }
    if (haloRef.current) {
      const s = hovered ? 0.95 : 0.42;
      haloRef.current.scale.lerp(new THREE.Vector3(s, s, 1), k);
      const mat = haloRef.current.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, hovered ? 0.65 : 0.2, k);
    }
    if (tetherMatRef.current) {
      tetherMatRef.current.opacity = THREE.MathUtils.lerp(
        tetherMatRef.current.opacity,
        hovered ? 0.48 : 0,
        k,
      );
    }
  });

  return (
    <group position={pos}>
      {/* Dynamic tether line to central hub on hover */}
      <lineSegments geometry={tetherGeometry}>
        <lineBasicMaterial
          ref={tetherMatRef}
          color={destination.accent}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>

      {/* OpenRouter-style satellite constellation cluster */}
      <ConstellationCluster seed={seed} accent={destination.accent} hovered={hovered} />

      {/* Additive glow aura */}
      {glowTexture && (
        <sprite ref={haloRef} scale={[0.42, 0.42, 1]}>
          <spriteMaterial
            map={glowTexture}
            color={destination.accent}
            transparent
            opacity={0.2}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}

      {/* Outer precision ring */}
      <mesh>
        <ringGeometry args={[0.105, 0.128, 32]} />
        <meshBasicMaterial
          color={destination.accent}
          transparent
          opacity={hovered ? 0.95 : 0.34}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Interactive metallic-emissive node core */}
      <mesh
        ref={orbRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          handleHover(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          handleHover(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (typeof window !== "undefined") {
            window.location.hash = destination.href;
          }
        }}
      >
        <sphereGeometry args={[0.074, 28, 28]} />
        <meshPhysicalMaterial
          color={hovered ? "#ffffff" : "#0e1a2f"}
          emissive={destination.accent}
          emissiveIntensity={hovered ? 1.8 : 0.7}
          metalness={0.65}
          roughness={0.14}
          clearcoat={1}
        />
      </mesh>

      {/* Hover-only OpenRouter-style rich glassmorphic card */}
      <Html center distanceFactor={8} zIndexRange={[20, 0]} style={{ pointerEvents: "auto" }}>
        <a
          href={destination.href}
          aria-label={`Go to ${destination.label}`}
          onMouseEnter={() => handleHover(true)}
          onMouseLeave={() => handleHover(false)}
          onFocus={() => handleHover(true)}
          onBlur={() => handleHover(false)}
          className="relative flex size-10 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <div
            className={`pointer-events-none absolute bottom-full left-1/2 mb-3.5 w-56 -translate-x-1/2 rounded-xl border border-white/15 bg-[#090e1c]/92 p-3 text-left shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-200 ${
              hovered
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-1.5 scale-95 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                <span
                  className="size-1.5 rounded-full"
                  style={{
                    backgroundColor: destination.accent,
                    boxShadow: `0 0 8px ${destination.accent}`,
                  }}
                />
                {destination.label}
              </span>
              <span className="text-[10px] text-zinc-500">Click →</span>
            </div>
            <div className="mt-1 text-xs font-semibold text-white">{destination.title}</div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-white/10 pt-2 text-[10px]">
              <div>
                <div className="text-zinc-500">{destination.metaLeft[0]}</div>
                <div className="mt-0.5 truncate font-medium text-zinc-200">{destination.metaLeft[1]}</div>
              </div>
              <div>
                <div className="text-zinc-500">{destination.metaRight[0]}</div>
                <div className="mt-0.5 truncate font-medium text-zinc-200">{destination.metaRight[1]}</div>
              </div>
            </div>
          </div>
        </a>
      </Html>
    </group>
  );
}

function OrbitalPath({
  orbit,
  orbitIndex,
  glowTexture,
}: {
  orbit: (typeof orbitalPaths)[number];
  orbitIndex: number;
  glowTexture: THREE.CanvasTexture | null;
}) {
  const orbitGroup = useRef<THREE.Group>(null);
  const hoveredCount = useRef(0);
  const angleRef = useRef(0);

  useFrame((_, delta) => {
    if (!orbitGroup.current) return;
    const speedFactor = hoveredCount.current > 0 ? 0.14 : 1;
    angleRef.current += delta * orbit.speed * speedFactor;
    orbitGroup.current.rotation.z = angleRef.current;
  });

  const destinations = heroDestinations.filter((d) => d.orbitIndex === orbitIndex);

  return (
    <group rotation={orbit.tilt}>
      <group ref={orbitGroup}>
        <mesh>
          <torusGeometry args={[orbit.radius, 0.004, 8, 220]} />
          <meshBasicMaterial color={orbit.color} transparent opacity={orbit.opacity} />
        </mesh>
        {destinations.map((destination, idx) => (
          <NavigationOrb
            key={destination.href}
            destination={destination}
            radius={orbit.radius}
            seed={orbitIndex * 10 + idx + 1}
            glowTexture={glowTexture}
            onHoverChange={(isHovered) => {
              hoveredCount.current = Math.max(0, hoveredCount.current + (isHovered ? 1 : -1));
            }}
          />
        ))}
      </group>
    </group>
  );
}

function Starfield({ glowTexture }: { glowTexture: THREE.CanvasTexture | null }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 360;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (seededUnit(i + 1) - 0.5) * 18;
      positions[i * 3 + 1] = (seededUnit((i + 1) * 2.3) - 0.5) * 10;
      positions[i * 3 + 2] = (seededUnit((i + 1) * 3.7) - 0.5) * 10 - 2.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.007;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#d7ecff"
        size={0.045}
        map={glowTexture ?? undefined}
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function OrbitalSystem() {
  const { camera, size } = useThree();
  const isWide = size.width >= 1024;
  const scale = isWide ? 0.96 : 0.72;
  const glowTexture = useMemo(() => createSoftGlowTexture(), []);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      if (isWide) {
        camera.setViewOffset(size.width, size.height, -size.width * 0.22, 0, size.width, size.height);
      } else {
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();
    }
    return () => {
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.clearViewOffset();
        camera.updateProjectionMatrix();
      }
    };
  }, [camera, isWide, size.width, size.height]);

  useEffect(() => {
    return () => {
      glowTexture?.dispose();
    };
  }, [glowTexture]);

  return (
    <>
      <Starfield glowTexture={glowTexture} />
      <group position={[0, isWide ? -0.05 : -0.35, 0]} scale={scale}>
        <ObsidianHub glowTexture={glowTexture} />
        {ambientRings.map((ring) => (
          <mesh key={ring.radius} rotation={ring.tilt}>
            <torusGeometry args={[ring.radius, 0.0028, 8, 220]} />
            <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} />
          </mesh>
        ))}
        {orbitalPaths.map((orbit, orbitIndex) => (
          <OrbitalPath
            key={orbit.radius}
            orbit={orbit}
            orbitIndex={orbitIndex}
            glowTexture={glowTexture}
          />
        ))}
      </group>
      <OrbitControls
        target={[0, isWide ? -0.05 : -0.35, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.05}
        minPolarAngle={Math.PI * 0.32}
        maxPolarAngle={Math.PI * 0.68}
      />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0.35, 6.8], fov: 44 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[6, 5, 5]} intensity={1.8} color="#e0f2fe" />
        <pointLight position={[3, 2, 4]} intensity={2.6} color="#55d6ff" distance={14} />
        <pointLight position={[-4, -2, 3]} intensity={1.8} color="#9b8cff" distance={14} />

        {/* Studio IBL reflections for liquid dark-chrome hub */}
        <Environment resolution={256}>
          <Lightformer
            form="ring"
            intensity={2.4}
            color="#55d6ff"
            position={[3, 3, 4]}
            scale={6}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#c4b5fd"
            position={[-5, -2, 3]}
            scale={[8, 2, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            position={[0, 6, 2]}
            scale={[10, 1.5, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <OrbitalSystem />
      </Canvas>

      {/* Seamless edge fades */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_50%,_rgba(85,214,255,0.08),_transparent_56%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070b16] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#070b16]/80 via-[#070b16]/35 to-transparent lg:w-[42%]" />

      <p className="pointer-events-none absolute bottom-6 right-6 z-10 hidden items-center gap-2 rounded-full border border-white/10 bg-[#070b16]/45 px-3.5 py-1.5 text-[11px] tracking-wide text-zinc-400 backdrop-blur-md sm:inline-flex">
        <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_#55d6ff]" />
        Hover a node · Drag to orbit
      </p>
    </div>
  );
}
