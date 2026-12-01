"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type SubNode = {
  id: string;
  label: string;
  detail: string;
  metric: string;
  href: string;
  angle: number;
  dist: number;
  z: number;
  size: number;
};

type ClusterConfig = {
  id: string;
  label: string;
  title: string;
  href: string;
  orbitIndex: number;
  phase: number;
  accent: string;
  metaLeft: [string, string];
  metaRight: [string, string];
  items: { label: string; detail: string; metric: string; href?: string }[];
};

const orbitalPaths = [
  { radius: 2.55, tilt: [1.34, 0.14, -0.14] as [number, number, number], speed: 0.06, color: "#f5d399", opacity: 0.17 },
  { radius: 3.4, tilt: [1.26, -0.12, 0.08] as [number, number, number], speed: -0.042, color: "#e8a246", opacity: 0.14 },
  { radius: 4.2, tilt: [1.38, 0.18, -0.1] as [number, number, number], speed: 0.028, color: "#d97706", opacity: 0.11 },
];

const ambientRings = [
  { radius: 2.08, tilt: [1.34, 0.12, -0.15] as [number, number, number], opacity: 0.1, color: "#fde68a" },
  { radius: 4.9, tilt: [1.3, 0.05, -0.06] as [number, number, number], opacity: 0.06, color: "#e8a246" },
];

const clusters: ClusterConfig[] = [
  {
    id: "about",
    label: "About",
    title: "AI Data, QA & IT Ops",
    href: "#about",
    orbitIndex: 0,
    phase: 0.5,
    accent: "#f5d399",
    metaLeft: ["Location", "Lalitpur, Nepal"],
    metaRight: ["Degree", "BSc CSIT"],
    items: [
      { label: "AI Data Ops", detail: "Structured ML datasets", metric: "CloudFactory" },
      { label: "QA Auditing", detail: "Edge cases & anomalies", metric: "High accuracy" },
      { label: "IT Support", detail: "Hardware & systems", metric: "Outsource Array" },
      { label: "Lalitpur, NP", detail: "Chapagaun, Nepal", metric: "UTC+5:45" },
      { label: "BSc CSIT", detail: "Tribhuvan University", metric: "2022 — 2026" },
    ],
  },
  {
    id: "skills",
    label: "Skills",
    title: "Data & Network Stack",
    href: "#skills",
    orbitIndex: 0,
    phase: Math.PI + 0.5,
    accent: "#e8a246",
    metaLeft: ["Core", "Annotation · QA"],
    metaRight: ["Infra", "Zyxel VPN · Python"],
    items: [
      { label: "Data Annotation", detail: "ML dataset structuring", metric: "CloudFactory" },
      { label: "Quality Assurance", detail: "Batch QA & formatting", metric: "CloudFactory" },
      { label: "IT Support", detail: "Hardware & connectivity", metric: "Outsource Array" },
      { label: "Zyxel VPN", detail: "Remote VPN admin", metric: "Networking" },
      { label: "Python", detail: "Scripting & automation", metric: "Intermediate" },
      { label: "Excel & Data", detail: "Spreadsheets & entry", metric: "Intermediate" },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    title: "Bhansa Click",
    href: "#projects",
    orbitIndex: 1,
    phase: 1.1,
    accent: "#fb923c",
    metaLeft: ["Stack", "React · Django · YOLO"],
    metaRight: ["Type", "AI Recipe App"],
    items: [
      { label: "Bhansa Click", detail: "AI recipe discovery app", metric: "Full Stack" },
      { label: "YOLO Vision", detail: "Photo ingredient detection", metric: "Computer Vision" },
      { label: "React UI", detail: "Interactive web frontend", metric: "Frontend" },
      { label: "Django API", detail: "Backend & user accounts", metric: "Python" },
      { label: "Pantry Tracker", detail: "Inventory management", metric: "Feature" },
      { label: "GitHub Repo", detail: "Darshann0/Bhansa-Click", metric: "Open Source" },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    title: "CloudFactory & Outsource Array",
    href: "#experience",
    orbitIndex: 1,
    phase: Math.PI + 1.1,
    accent: "#fcd34d",
    metaLeft: ["Current", "CloudFactory · QA"],
    metaRight: ["Prior", "Tech Supervisor"],
    items: [
      { label: "CloudFactory", detail: "AI data & QA worker", metric: "Jun 2024 — Now" },
      { label: "QA Audits", detail: "Anomaly & edge-case checks", metric: "CloudFactory" },
      { label: "Outsource Array", detail: "Tech Supervisor", metric: "2023 — 2024" },
      { label: "Zyxel VPN Ops", detail: "Remote team access", metric: "Network Admin" },
      { label: "Device Provisioning", detail: "Smartphones & attendance", metric: "IT Support" },
    ],
  },
  {
    id: "education",
    label: "Education",
    title: "Tribhuvan University",
    href: "#education",
    orbitIndex: 2,
    phase: 0.35,
    accent: "#f5d399",
    metaLeft: ["Program", "BSc CSIT"],
    metaRight: ["Timeline", "2022 — 2026"],
    items: [
      { label: "BSc CSIT", detail: "Patan Multiple Campus", metric: "2022 — 2026" },
      { label: "+2 Science", detail: "Bajrabharai HSS", metric: "2.87 CGPA" },
      { label: "SEE", detail: "Bani Bilas HSS", metric: "3.60 GPA" },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    title: "Get in Touch",
    href: "#contact",
    orbitIndex: 2,
    phase: Math.PI + 0.35,
    accent: "#e8a246",
    metaLeft: ["Email", "Direct & GitHub"],
    metaRight: ["Status", "Open to Connect"],
    items: [
      { label: "Email", detail: "su.darshantimalsinaa@gmail.com", metric: "Direct", href: "mailto:su.darshantimalsinaa@gmail.com" },
      { label: "Phone", detail: "+977 9861970054", metric: "Nepal", href: "tel:+9779861970054" },
      { label: "GitHub", detail: "github.com/Darshann0", metric: "Code", href: "https://github.com/Darshann0" },
      { label: "LinkedIn", detail: "Sudarshan Timalsina", metric: "Profile", href: "https://www.linkedin.com/in/sudarshan-timalsina-29320b224" },
    ],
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
  gradient.addColorStop(0, "rgba(255,250,240,1)");
  gradient.addColorStop(0.28, "rgba(255,218,160,0.55)");
  gradient.addColorStop(0.6, "rgba(232,162,70,0.12)");
  gradient.addColorStop(1, "rgba(232,162,70,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/* Lightweight single-pass volumetric raymarched Gargantua Black Hole shader */
const blackHoleVertex = `
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const blackHoleFragment = `
  uniform float uTime;
  uniform vec3 uLocalCam;
  varying vec3 vLocalPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(17.1, 31.7);
      a *= 0.48;
    }
    return v;
  }

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    vec3 ro = uLocalCam;
    vec3 rd = normalize(vLocalPos - uLocalCam);

    // Slight cinematic tilt of the accretion plane
    ro.yz = rot2(0.24) * ro.yz;
    rd.yz = rot2(0.24) * rd.yz;
    ro.xy = rot2(-0.14) * ro.xy;
    rd.xy = rot2(-0.14) * rd.xy;

    // Intersect ray with bounding sphere R = 2.85
    float R = 2.85;
    float b = dot(ro, rd);
    float c = dot(ro, ro) - R * R;
    float disc = b * b - c;
    if (disc < 0.0) discard;

    float sq = sqrt(disc);
    float tNear = max(0.0, -b - sq);
    float tFar = -b + sq;
    if (tFar <= 0.0) discard;

    vec3 p = ro + rd * tNear;
    vec3 vel = rd;

    vec3 glow = vec3(0.0);
    float hitHorizon = 0.0;
    float minR = 10.0;
    float horizonR = 0.56;

    for (int i = 0; i < 48; i++) {
      float r = length(p);
      minR = min(minR, r);

      if (r < horizonR) {
        hitHorizon = 1.0;
        break;
      }
      if (r > R + 0.15 && dot(p, vel) > 0.0) {
        break;
      }

      // Adaptive step size: fine near horizon & disk plane, larger outside
      float dt = clamp(r * 0.11, 0.032, 0.18);
      dt = min(dt, max(0.025, abs(p.y) * 0.45 + 0.028));

      // Relativistic gravitational light bending
      float r2 = r * r + 0.004;
      vec3 grav = -p * (0.44 / (r2 * r));
      vel = normalize(vel + grav * dt);

      vec3 nextP = p + vel * dt;

      // Volumetric accretion disk sampling around y = 0
      float radial = length(p.xz);
      float diskHalfH = mix(0.045, 0.14, clamp((radial - 0.75) / 1.8, 0.0, 1.0));
      if (radial > 0.68 && radial < 2.65 && abs(p.y) < diskHalfH * 2.4) {
        float vertical = exp(-(p.y * p.y) / (diskHalfH * diskHalfH * 0.65));
        float normR = clamp((radial - 0.68) / (2.65 - 0.68), 0.0, 1.0);
        float radialEnv = smoothstep(0.0, 0.07, normR) * pow(1.0 - normR, 1.85);

        float ang = atan(p.z, p.x);
        float swirl = ang + 3.8 / (radial + 0.22) - uTime * 0.48;
        float turb = fbm(vec2(normR * 7.5 - uTime * 0.12, swirl * 2.2));
        float rings = 0.62 + 0.38 * sin(normR * 28.0 - swirl * 1.5 + turb * 4.0);
        float density = vertical * radialEnv * (0.35 + 0.65 * turb * rings);

        // Relativistic Doppler beaming (approaching side hotter & brighter)
        vec3 tangent = normalize(vec3(-p.z, 0.0, p.x));
        float doppler = 0.68 + 0.56 * clamp(dot(tangent, -rd), -1.0, 1.0);

        float hotInner = exp(-normR * 6.5);
        vec3 deepCopper = vec3(0.55, 0.16, 0.03);
        vec3 moltenAmber = vec3(0.95, 0.58, 0.18);
        vec3 whiteGold = vec3(1.0, 0.94, 0.82);

        vec3 diskCol = mix(deepCopper, moltenAmber, smoothstep(0.08, 0.72, turb * (1.0 - normR * 0.4)));
        diskCol = mix(diskCol, whiteGold, clamp(hotInner * 1.2 + smoothstep(0.68, 0.95, turb * doppler) * 0.45, 0.0, 1.0));

        glow += diskCol * density * doppler * dt * 4.8;
      }

      // Razor-sharp photon sphere glow right outside the event horizon
      float photonBand = exp(-abs(r - 0.62) * 26.0);
      glow += vec3(1.0, 0.84, 0.58) * photonBand * dt * 1.15;

      p = nextP;
    }

    // Subtle secondary grazing Einstein ring
    float einstein = exp(-abs(minR - 0.61) * 18.0) * (1.0 - hitHorizon);
    glow += vec3(1.0, 0.9, 0.72) * einstein * 0.55;

    // Filmic soft shoulder
    vec3 color = vec3(1.0) - exp(-glow * 1.25);

    // Event horizon silhouette occludes background while glow blends seamlessly
    float lum = max(color.r, max(color.g, color.b));
    float alpha = clamp(hitHorizon + smoothstep(0.015, 0.65, lum), 0.0, 1.0);

    // Dark obsidian core fill when hitting horizon
    vec3 finalCol = mix(vec3(0.012, 0.012, 0.018), color, clamp(lum * 1.35, 0.0, 1.0));
    if (hitHorizon < 0.5) {
      finalCol = color;
    }

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(finalCol, alpha);
  }
`;

function GargantuaBlackHole() {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const localCam = useMemo(() => new THREE.Vector3(), []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLocalCam: { value: new THREE.Vector3(0, 0, 7) },
    }),
    [],
  );

  useFrame((state) => {
    if (!meshRef.current || !matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    localCam.copy(state.camera.position);
    meshRef.current.worldToLocal(localCam);
    matRef.current.uniforms.uLocalCam.value.copy(localCam);
  });

  return (
    <mesh ref={meshRef} renderOrder={2}>
      <sphereGeometry args={[2.85, 36, 36]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={blackHoleVertex}
        fragmentShader={blackHoleFragment}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function InteractiveSubNode({
  sub,
  cluster,
  isZoomed,
  clusterHovered,
  onSubHover,
}: {
  sub: SubNode;
  cluster: ClusterConfig;
  isZoomed: boolean;
  clusterHovered: boolean;
  onSubHover: (hovered: boolean) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const active = hovered || isZoomed || clusterHovered;
  const idleColor = useMemo(() => new THREE.Color("#9e9588"), []);
  const accentColor = useMemo(() => new THREE.Color(cluster.accent), [cluster.accent]);
  const whiteColor = useMemo(() => new THREE.Color("#fff7ed"), []);

  const setHover = (v: boolean) => {
    setHovered(v);
    onSubHover(v);
    if (typeof document !== "undefined") {
      document.body.style.cursor = v ? "pointer" : "auto";
    }
  };

  useFrame((_, delta) => {
    const k = Math.min(1, delta * 10);
    if (meshRef.current) {
      const targetScale = hovered ? 1.8 : isZoomed ? 1.35 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), k);
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      mat.color.lerp(hovered ? whiteColor : active ? accentColor : idleColor, k);
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, hovered ? 1 : active ? 0.92 : 0.44, k);
    }
    if (ringRef.current) {
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, hovered ? 0.95 : isZoomed ? 0.35 : 0, k);
    }
  });

  const navigate = () => {
    if (typeof window === "undefined") return;
    if (sub.href.startsWith("http") || sub.href.startsWith("mailto:") || sub.href.startsWith("tel:")) {
      window.open(sub.href, sub.href.startsWith("http") ? "_blank" : "_self", "noreferrer");
    } else {
      window.location.hash = sub.href;
    }
  };

  return (
    <group position={[Math.cos(sub.angle) * sub.dist, Math.sin(sub.angle) * sub.dist, sub.z]}>
      <mesh ref={ringRef}>
        <ringGeometry args={[sub.size * 1.45, sub.size * 1.9, 24]} />
        <meshBasicMaterial color={cluster.accent} transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHover(false);
        }}
        onClick={(e) => {
          e.stopPropagation();
          navigate();
        }}
      >
        <sphereGeometry args={[sub.size, 14, 14]} />
        <meshBasicMaterial color="#9e9588" transparent opacity={0.44} />
      </mesh>

      {/* Screen-space label when zoomed in, plus compact tooltip on hover */}
      {(isZoomed || hovered) && (
        <Html center zIndexRange={[30, 10]} style={{ pointerEvents: "none" }}>
          <div className="relative">
            {isZoomed && (
              <span
                className={`whitespace-nowrap pl-4 font-sans text-[11px] font-medium tracking-tight transition-colors ${
                  hovered ? "text-white" : "text-[#e7e2d8]/85"
                }`}
                style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}
              >
                {sub.label}
              </span>
            )}

            {hovered && (
              <div className="absolute bottom-full left-1/2 mb-3 w-[205px] -translate-x-1/2 rounded-xl border border-[#fff5e6]/14 bg-[#08070a]/94 p-2.5 text-left shadow-[0_12px_32px_rgba(0,0,0,0.78)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#a19b90]">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="size-1.5 rounded-full"
                      style={{
                        backgroundColor: cluster.accent,
                        boxShadow: `0 0 6px ${cluster.accent}`,
                      }}
                    />
                    {cluster.label}
                  </span>
                  <span className="text-[#716b62]">{sub.metric}</span>
                </div>
                <div className="mt-1 text-[12px] font-medium text-[#f5f2eb]">{sub.label}</div>
                <div className="mt-1 text-[10.5px] leading-snug text-[#a19b90]">{sub.detail}</div>
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

function ConstellationCluster({
  cluster,
  radius,
  seed,
  glowTexture,
  isZoomed,
  anyZoomed,
  onRequestZoom,
  onHoverChange,
}: {
  cluster: ClusterConfig;
  radius: number;
  seed: number;
  glowTexture: THREE.CanvasTexture | null;
  isZoomed: boolean;
  anyZoomed: boolean;
  onRequestZoom: (worldPos: THREE.Vector3) => void;
  onHoverChange: (hovered: boolean) => void;
}) {
  const [centerHovered, setCenterHovered] = useState(false);
  const [subHoveredCount, setSubHoveredCount] = useState(0);
  const groupRef = useRef<THREE.Group>(null);
  const clusterSpinRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Sprite>(null);
  const spokeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const ambientMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ambientInstRef = useRef<THREE.InstancedMesh>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didLongPressRef = useRef(false);

  const hovered = centerHovered || subHoveredCount > 0;
  const highlighted = hovered || isZoomed;

  const pos = useMemo<[number, number, number]>(
    () => [Math.cos(cluster.phase) * radius, Math.sin(cluster.phase) * radius, 0],
    [cluster.phase, radius],
  );

  // Build interactive sub-nodes + ambient filler dots
  const { subNodes, ambientDots, spokeGeometry } = useMemo(() => {
    const subs: SubNode[] = cluster.items.map((item, idx) => {
      const baseAngle = (idx / cluster.items.length) * Math.PI * 2 + seededUnit(seed * 13 + idx) * 0.45;
      const dist = 0.24 + seededUnit(seed * 29 + idx * 5) * 0.26;
      const z = (seededUnit(seed * 41 + idx * 7) - 0.5) * 0.1;
      return {
        id: `${cluster.id}-${idx}`,
        label: item.label,
        detail: item.detail,
        metric: item.metric,
        href: item.href ?? cluster.href,
        angle: baseAngle,
        dist,
        z,
        size: 0.028 + seededUnit(seed * 53 + idx * 3) * 0.012,
      };
    });

    const amb: { pos: THREE.Vector3; scale: number }[] = [];
    const linePts: THREE.Vector3[] = [];
    const origin = new THREE.Vector3(0, 0, 0);

    subs.forEach((s) => {
      linePts.push(origin, new THREE.Vector3(Math.cos(s.angle) * s.dist, Math.sin(s.angle) * s.dist, s.z));
    });

    for (let i = 0; i < 24; i += 1) {
      const a = seededUnit(seed * 71 + i * 3.1) * Math.PI * 2;
      const d = 0.16 + Math.pow(seededUnit(seed * 83 + i * 5.3), 0.75) * 0.42;
      const v = new THREE.Vector3(Math.cos(a) * d * 1.2, Math.sin(a) * d * 0.85, (seededUnit(seed * 97 + i) - 0.5) * 0.12);
      amb.push({ pos: v, scale: 0.009 + seededUnit(seed * 101 + i) * 0.012 });
      if (i % 3 === 0) linePts.push(origin, v);
    }

    return {
      subNodes: subs,
      ambientDots: amb,
      spokeGeometry: new THREE.BufferGeometry().setFromPoints(linePts),
    };
  }, [cluster.href, cluster.id, cluster.items, seed]);

  useEffect(() => {
    if (!ambientInstRef.current) return;
    const dummy = new THREE.Object3D();
    ambientDots.forEach((d, idx) => {
      dummy.position.copy(d.pos);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      ambientInstRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    ambientInstRef.current.instanceMatrix.needsUpdate = true;
  }, [ambientDots]);

  useEffect(() => {
    onHoverChange(hovered);
  }, [hovered, onHoverChange]);

  const idleColor = useMemo(() => new THREE.Color("#9e9588"), []);
  const accentColor = useMemo(() => new THREE.Color(cluster.accent), [cluster.accent]);

  useFrame((_, delta) => {
    const k = Math.min(1, delta * 9);
    if (clusterSpinRef.current) {
      clusterSpinRef.current.rotation.z += delta * (isZoomed ? 0.04 : hovered ? 0.18 : 0.08);
      const targetScale = isZoomed ? 1.48 : hovered ? 1.2 : 1;
      clusterSpinRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), k);
    }
    if (orbRef.current) {
      const s = centerHovered ? 1.38 : isZoomed ? 1.25 : 1;
      orbRef.current.scale.lerp(new THREE.Vector3(s, s, s), k);
    }
    if (haloRef.current) {
      const s = highlighted ? 0.86 : 0.38;
      haloRef.current.scale.lerp(new THREE.Vector3(s, s, 1), k);
      const mat = haloRef.current.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, highlighted ? 0.6 : 0.18, k);
    }
    if (spokeMatRef.current) {
      spokeMatRef.current.opacity = THREE.MathUtils.lerp(
        spokeMatRef.current.opacity,
        isZoomed ? 0.5 : hovered ? 0.36 : 0.08,
        k,
      );
    }
    if (ambientMatRef.current) {
      ambientMatRef.current.color.lerp(highlighted ? accentColor : idleColor, k);
      ambientMatRef.current.opacity = THREE.MathUtils.lerp(
        ambientMatRef.current.opacity,
        anyZoomed && !isZoomed ? 0.12 : highlighted ? 0.85 : 0.3,
        k,
      );
    }
  });

  const triggerZoom = () => {
    if (!groupRef.current) return;
    const worldPos = new THREE.Vector3();
    groupRef.current.getWorldPosition(worldPos);
    onRequestZoom(worldPos);
  };

  const handlePointerDown = () => {
    didLongPressRef.current = false;
    holdTimerRef.current = setTimeout(() => {
      didLongPressRef.current = true;
      triggerZoom();
    }, 240);
  };

  const handlePointerUp = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  return (
    <group ref={groupRef} position={pos}>
      <group ref={clusterSpinRef}>
        <lineSegments geometry={spokeGeometry}>
          <lineBasicMaterial
            ref={spokeMatRef}
            color={cluster.accent}
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </lineSegments>

        <instancedMesh ref={ambientInstRef} args={[undefined, undefined, ambientDots.length]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial
            ref={ambientMatRef}
            color="#9e9588"
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </instancedMesh>

        {subNodes.map((sub) => (
          <InteractiveSubNode
            key={sub.id}
            sub={sub}
            cluster={cluster}
            isZoomed={isZoomed}
            clusterHovered={centerHovered}
            onSubHover={(h) => setSubHoveredCount((c) => Math.max(0, c + (h ? 1 : -1)))}
          />
        ))}
      </group>

      {glowTexture && (
        <sprite ref={haloRef} scale={[0.38, 0.38, 1]}>
          <spriteMaterial
            map={glowTexture}
            color={cluster.accent}
            transparent
            opacity={0.18}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}

      <mesh>
        <ringGeometry args={[0.095, 0.115, 32]} />
        <meshBasicMaterial
          color={cluster.accent}
          transparent
          opacity={highlighted ? 0.95 : 0.34}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh
        ref={orbRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setCenterHovered(true);
          if (typeof document !== "undefined") document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setCenterHovered(false);
          handlePointerUp();
          if (typeof document !== "undefined") document.body.style.cursor = "auto";
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
          handlePointerDown();
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          handlePointerUp();
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (didLongPressRef.current) return;
          if (!isZoomed) {
            triggerZoom();
          } else if (typeof window !== "undefined") {
            window.location.hash = cluster.href;
          }
        }}
      >
        <sphereGeometry args={[0.068, 24, 24]} />
        <meshStandardMaterial
          color={centerHovered ? "#fff7ed" : "#16120e"}
          emissive={cluster.accent}
          emissiveIntensity={highlighted ? 1.7 : 0.72}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      {/* Compact fixed-size hover card (no distanceFactor scaling) */}
      {centerHovered && (
        <Html center zIndexRange={[35, 10]} style={{ pointerEvents: "none" }}>
          <div className="relative">
            <div className="absolute bottom-full left-1/2 mb-3.5 w-[212px] -translate-x-1/2 rounded-xl border border-[#fff5e6]/14 bg-[#08070a]/94 p-2.5 text-left shadow-[0_12px_36px_rgba(0,0,0,0.8)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#a19b90]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="size-1.5 rounded-full"
                    style={{
                      backgroundColor: cluster.accent,
                      boxShadow: `0 0 6px ${cluster.accent}`,
                    }}
                  />
                  {cluster.label}
                </span>
                <span className="text-[#716b62]">{isZoomed ? "Click to open" : "Click / hold"}</span>
              </div>
              <div className="mt-1 text-[12px] font-medium text-[#f5f2eb]">{cluster.title}</div>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#fff5e6]/10 pt-2 text-[10px]">
                <div>
                  <div className="font-mono text-[9px] text-[#716b62]">{cluster.metaLeft[0]}</div>
                  <div className="mt-0.5 truncate text-[#e7e2d8]">{cluster.metaLeft[1]}</div>
                </div>
                <div>
                  <div className="font-mono text-[9px] text-[#716b62]">{cluster.metaRight[0]}</div>
                  <div className="mt-0.5 truncate text-[#e7e2d8]">{cluster.metaRight[1]}</div>
                </div>
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function OrbitalPath({
  orbit,
  orbitIndex,
  glowTexture,
  zoomedClusterId,
  onSelectCluster,
}: {
  orbit: (typeof orbitalPaths)[number];
  orbitIndex: number;
  glowTexture: THREE.CanvasTexture | null;
  zoomedClusterId: string | null;
  onSelectCluster: (id: string, worldPos: THREE.Vector3) => void;
}) {
  const orbitGroup = useRef<THREE.Group>(null);
  const hoveredCount = useRef(0);
  const angleRef = useRef(0);

  const orbitClusters = clusters.filter((c) => c.orbitIndex === orbitIndex);
  const hasZoomedHere = orbitClusters.some((c) => c.id === zoomedClusterId);

  useFrame((_, delta) => {
    if (!orbitGroup.current) return;
    const speedFactor = hasZoomedHere ? 0 : hoveredCount.current > 0 ? 0.1 : 1;
    angleRef.current += delta * orbit.speed * speedFactor;
    orbitGroup.current.rotation.z = angleRef.current;
  });

  const handleHoverChange = useCallback((isHovered: boolean) => {
    hoveredCount.current = Math.max(0, hoveredCount.current + (isHovered ? 1 : -1));
  }, []);

  return (
    <group rotation={orbit.tilt}>
      <group ref={orbitGroup}>
        <mesh>
          <torusGeometry args={[orbit.radius, 0.0034, 8, 220]} />
          <meshBasicMaterial color={orbit.color} transparent opacity={orbit.opacity} />
        </mesh>
        {orbitClusters.map((cluster, idx) => (
          <ConstellationCluster
            key={cluster.id}
            cluster={cluster}
            radius={orbit.radius}
            seed={orbitIndex * 10 + idx + 1}
            glowTexture={glowTexture}
            isZoomed={zoomedClusterId === cluster.id}
            anyZoomed={zoomedClusterId !== null}
            onRequestZoom={(worldPos) => onSelectCluster(cluster.id, worldPos)}
            onHoverChange={handleHoverChange}
          />
        ))}
      </group>
    </group>
  );
}

function Starfield({ glowTexture }: { glowTexture: THREE.CanvasTexture | null }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 340;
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
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.005;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#f5e6cc"
        size={0.04}
        map={glowTexture ?? undefined}
        sizeAttenuation
        transparent
        opacity={0.34}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function OrbitalSystem({
  zoomedClusterId,
  zoomTarget,
  onSelectCluster,
}: {
  zoomedClusterId: string | null;
  zoomTarget: THREE.Vector3 | null;
  onSelectCluster: (id: string, worldPos: THREE.Vector3) => void;
}) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isWide = size.width >= 1024;
  const scale = isWide ? 0.92 : 0.68;
  const glowTexture = useMemo(() => createSoftGlowTexture(), []);

  const defaultCamPos = useMemo(() => new THREE.Vector3(0, 0.55, 7.6), []);
  const defaultTarget = useMemo(() => new THREE.Vector3(0, isWide ? -0.04 : -0.32, 0), [isWide]);
  const desiredCamPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const isTransitioning = useRef(false);

  useEffect(() => {
    isTransitioning.current = true;
  }, [zoomedClusterId, zoomTarget]);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      if (isWide && !zoomedClusterId) {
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
  }, [camera, isWide, size.width, size.height, zoomedClusterId]);

  useEffect(() => {
    return () => {
      glowTexture?.dispose();
    };
  }, [glowTexture]);

  useFrame((_, delta) => {
    if (!controlsRef.current || !isTransitioning.current) return;
    const k = Math.min(1, delta * 5.2);

    if (zoomedClusterId && zoomTarget) {
      desiredTarget.copy(zoomTarget);
      desiredCamPos.copy(zoomTarget).add(new THREE.Vector3(0, 0.28, 2.05));
    } else {
      desiredTarget.copy(defaultTarget);
      desiredCamPos.copy(defaultCamPos);
    }

    camera.position.lerp(desiredCamPos, k);
    controlsRef.current.target.lerp(desiredTarget, k);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredCamPos) < 0.02 &&
      controlsRef.current.target.distanceTo(desiredTarget) < 0.02
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <>
      <Starfield glowTexture={glowTexture} />
      <group position={[0, isWide ? -0.04 : -0.32, 0]} scale={scale}>
        <GargantuaBlackHole />
        {ambientRings.map((ring) => (
          <mesh key={ring.radius} rotation={ring.tilt}>
            <torusGeometry args={[ring.radius, 0.0024, 8, 220]} />
            <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} />
          </mesh>
        ))}
        {orbitalPaths.map((orbit, orbitIndex) => (
          <OrbitalPath
            key={orbit.radius}
            orbit={orbit}
            orbitIndex={orbitIndex}
            glowTexture={glowTexture}
            zoomedClusterId={zoomedClusterId}
            onSelectCluster={onSelectCluster}
          />
        ))}
      </group>
      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.72}
        onStart={() => {
          isTransitioning.current = false;
        }}
      />
    </>
  );
}

export function HeroScene() {
  const [zoomedClusterId, setZoomedClusterId] = useState<string | null>(null);
  const [zoomTarget, setZoomTarget] = useState<THREE.Vector3 | null>(null);

  const resetZoom = useCallback(() => {
    setZoomedClusterId(null);
    setZoomTarget(null);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") resetZoom();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [resetZoom]);

  const zoomedCluster = clusters.find((c) => c.id === zoomedClusterId);

  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0.55, 7.6], fov: 44 }}
        dpr={[1, 2]}
        onPointerMissed={() => {
          if (zoomedClusterId) resetZoom();
        }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
      >
        <ambientLight intensity={0.25} />
        <pointLight position={[2, 2, 4]} intensity={2.1} color="#f5d399" distance={14} />
        <pointLight position={[-3, -2, 3]} intensity={1.1} color="#b45309" distance={14} />
        <OrbitalSystem
          zoomedClusterId={zoomedClusterId}
          zoomTarget={zoomTarget}
          onSelectCluster={(id, worldPos) => {
            setZoomedClusterId(id);
            setZoomTarget(worldPos.clone());
          }}
        />
      </Canvas>

      {/* Seamless atmospheric fades */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_50%,_rgba(232,162,70,0.065),_transparent_52%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#050507] to-transparent" />
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#050507]/85 via-[#050507]/38 to-transparent transition-opacity duration-300 lg:w-[42%] ${
          zoomedClusterId ? "opacity-25" : "opacity-100"
        }`}
      />

      {zoomedCluster ? (
        <div className="absolute bottom-7 right-7 z-20 flex items-center gap-2">
          <a
            href={zoomedCluster.href}
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-[#0a090c]/85 px-3.5 py-1.5 font-mono text-[11px] text-accent-soft backdrop-blur-md transition hover:border-accent hover:text-white"
          >
            Jump to {zoomedCluster.label}
          </a>
          <button
            type="button"
            onClick={resetZoom}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#fff5e6]/14 bg-[#0a090c]/85 px-3.5 py-1.5 font-mono text-[11px] text-[#e7e2d8] backdrop-blur-md transition hover:border-[#fff5e6]/30"
          >
            Esc · Back to orbit
          </button>
        </div>
      ) : (
        <p className="pointer-events-none absolute bottom-7 right-7 z-10 hidden items-center gap-2 rounded-full border border-[#fff5e6]/10 bg-[#050507]/60 px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-[#a19b90] backdrop-blur-md sm:inline-flex">
          <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_#e8a246]" />
          Click or hold a node to zoom · Drag to orbit
        </p>
      )}
    </div>
  );
}
