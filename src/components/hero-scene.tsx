"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type HeroDestination = {
  label: string;
  href: string;
  orbitIndex: number;
  phase: number;
  labelSide: "left" | "right";
};

const orbitalPaths = [
  { radius: 1.48, tilt: [0.9, 0.1, 0.05] as [number, number, number], speed: 0.12, color: "#55d6ff" },
  { radius: 1.66, tilt: [1.25, -0.5, -0.2] as [number, number, number], speed: -0.1, color: "#9b8cff" },
  { radius: 1.84, tilt: [0.45, 0.8, 0.3] as [number, number, number], speed: 0.075, color: "#55d6ff" },
];

const heroDestinations: HeroDestination[] = [
  { label: "About", href: "#about", orbitIndex: 0, phase: 0.4, labelSide: "right" },
  { label: "Skills", href: "#skills", orbitIndex: 0, phase: Math.PI + 0.4, labelSide: "left" },
  { label: "Projects", href: "#projects", orbitIndex: 1, phase: 0.3, labelSide: "right" },
  { label: "Experience", href: "#experience", orbitIndex: 1, phase: Math.PI + 0.3, labelSide: "left" },
  { label: "Education", href: "#education", orbitIndex: 2, phase: 0.5, labelSide: "right" },
  { label: "Contact", href: "#contact", orbitIndex: 2, phase: Math.PI + 0.5, labelSide: "left" },
];

function NeuralGlobe() {
  const globe = useRef<THREE.Group>(null);
  const { pointGeometry, connectionGeometry } = useMemo(() => {
    const pointCount = 780;
    const surfacePoints: THREE.Vector3[] = [];
    const connectionPoints: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let index = 0; index < pointCount; index += 1) {
      const y = 1 - ((index + 0.5) / pointCount) * 2;
      const ringRadius = Math.sqrt(1 - y * y);
      const angle = goldenAngle * index;
      const distortion = 1 + 0.035 * Math.sin(angle * 3) * Math.cos(y * 8);
      surfacePoints.push(
        new THREE.Vector3(
          Math.cos(angle) * ringRadius * distortion * 1.25,
          y * distortion * 1.25,
          Math.sin(angle) * ringRadius * distortion * 1.25,
        ),
      );
    }

    for (let index = 0; index < surfacePoints.length; index += 1) {
      for (let neighbor = index + 1; neighbor < surfacePoints.length; neighbor += 1) {
        if (surfacePoints[index].distanceToSquared(surfacePoints[neighbor]) < 0.075) {
          connectionPoints.push(surfacePoints[index], surfacePoints[neighbor]);
        }
      }
    }

    return {
      pointGeometry: new THREE.BufferGeometry().setFromPoints(surfacePoints),
      connectionGeometry: new THREE.BufferGeometry().setFromPoints(connectionPoints),
    };
  }, []);

  useFrame((state) => {
    if (!globe.current) return;
    globe.current.rotation.y = state.clock.elapsedTime * 0.08;
    globe.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.06;
  });

  return (
    <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.12}>
      <group ref={globe}>
        <mesh>
          <icosahedronGeometry args={[1.25, 3]} />
          <meshPhysicalMaterial
            color="#4dcfff"
            roughness={0.3}
            metalness={0.65}
            wireframe
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </mesh>
        <lineSegments geometry={connectionGeometry}>
          <lineBasicMaterial color="#55d6ff" transparent opacity={0.22} depthWrite={false} />
        </lineSegments>
        <points geometry={pointGeometry}>
          <pointsMaterial
            color="#bdefff"
            size={0.014}
            sizeAttenuation
            transparent
            opacity={0.85}
            depthWrite={false}
          />
        </points>
        <mesh>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshPhysicalMaterial
            color="#75dcff"
            emissive="#1689b4"
            emissiveIntensity={0.8}
            roughness={0.16}
            metalness={0.25}
            clearcoat={1}
          />
        </mesh>
        <mesh rotation={[0.85, 0.2, 0.4]}>
          <torusGeometry args={[0.56, 0.009, 8, 96]} />
          <meshBasicMaterial color="#9b8cff" transparent opacity={0.72} />
        </mesh>
        <mesh rotation={[1.2, 0.6, -0.5]}>
          <torusGeometry args={[0.75, 0.006, 8, 96]} />
          <meshBasicMaterial color="#55d6ff" transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function NavigationOrb({ destination, radius }: { destination: HeroDestination; radius: number }) {
  return (
    <group
      position={[
        Math.cos(destination.phase) * radius,
        Math.sin(destination.phase) * radius,
        0,
      ]}
    >
      <mesh>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshPhysicalMaterial
          color="#8ae7ff"
          emissive="#1689b4"
          emissiveIntensity={0.45}
          roughness={0.12}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>
      <mesh position={[0.035, 0.04, 0.078]}>
        <sphereGeometry args={[0.022, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <Html center style={{ pointerEvents: "auto" }}>
        <a
          href={destination.href}
          aria-label={`Go to ${destination.label}`}
          className="group relative block size-10 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-accent-muted bg-[#0a1020]/95 px-3 py-1.5 text-xs text-zinc-100 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${
              destination.labelSide === "right" ? "left-full ml-2" : "right-full mr-2"
            }`}
          >
            {destination.label}
          </span>
        </a>
      </Html>
    </group>
  );
}

function OrbitalPath({
  orbit,
  orbitIndex,
}: {
  orbit: (typeof orbitalPaths)[number];
  orbitIndex: number;
}) {
  const orbitGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!orbitGroup.current) return;
    orbitGroup.current.rotation.z = state.clock.elapsedTime * orbit.speed;
  });

  return (
    <group rotation={orbit.tilt}>
      <group ref={orbitGroup}>
        <mesh>
          <torusGeometry args={[orbit.radius, 0.006, 8, 160]} />
          <meshBasicMaterial color={orbit.color} transparent opacity={0.62} />
        </mesh>
        {heroDestinations
          .filter((destination) => destination.orbitIndex === orbitIndex)
          .map((destination) => (
            <NavigationOrb
              key={destination.href}
              destination={destination}
              radius={orbit.radius}
            />
          ))}
      </group>
    </group>
  );
}

export function HeroScene() {
  const points = useMemo(() => {
    const seededUnit = (seed: number) => {
      const value = Math.sin(seed * 12.9898) * 43758.5453;
      return value - Math.floor(value);
    };

    return Array.from({ length: 220 }, (_, index) => [
      (seededUnit(index + 1) - 0.5) * 6,
      (seededUnit((index + 1) * 2) - 0.5) * 4,
      (seededUnit((index + 1) * 3) - 0.5) * 6,
    ] as [number, number, number]);
  }, []);

  return (
    <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 4, 4]} intensity={2.1} color="#55d6ff" />
        <pointLight position={[-4, -3, -3]} intensity={1.6} color="#9b8cff" />
        <NeuralGlobe />
        {orbitalPaths.map((orbit, orbitIndex) => (
          <OrbitalPath key={orbit.radius} orbit={orbit} orbitIndex={orbitIndex} />
        ))}
        <group>
          {points.map((point, index) => (
            <mesh key={index} position={point}>
              <sphereGeometry args={[0.018, 10, 10]} />
              <meshBasicMaterial color="#f8f8f2" />
            </mesh>
          ))}
        </group>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(85,214,255,0.08),_transparent_58%)]" />
      <p className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#070b16]/25 px-3 py-2 text-xs text-zinc-100 shadow-[0_2px_16px_rgba(0,0,0,0.28)] backdrop-blur-md">
        Click or tap a glowing dot to explore
      </p>
    </div>
  );
}
