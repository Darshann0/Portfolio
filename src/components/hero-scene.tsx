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
  { radius: 2.55, tilt: [1.34, 0.14, -0.14] as [number, number, number], speed: 0.058, color: "#f5d399", opacity: 0.16 },
  { radius: 3.4, tilt: [1.26, -0.12, 0.08] as [number, number, number], speed: -0.04, color: "#e8a246", opacity: 0.13 },
  { radius: 4.2, tilt: [1.38, 0.18, -0.1] as [number, number, number], speed: 0.026, color: "#d97706", opacity: 0.1 },
];

const ambientRings = [
  { radius: 2.08, tilt: [1.34, 0.12, -0.15] as [number, number, number], opacity: 0.09, color: "#fde68a" },
  { radius: 4.9, tilt: [1.3, 0.05, -0.06] as [number, number, number], opacity: 0.055, color: "#e8a246" },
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

/* Single-pass raymarched Gargantua Black Hole with gravitational starlight lensing */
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
  uniform float uLightMode;
  varying vec3 vLocalPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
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

  // Procedural starfield sampled along gravitationally bent ray direction
  vec3 lensedStarfield(vec3 dir, float deflection) {
    vec3 col = vec3(0.0);
    // Two star layers for crisp Einstein arcs near the photon sphere
    for (int layer = 0; layer < 2; layer++) {
      float scale = layer == 0 ? 42.0 : 88.0;
      vec3 p = dir * scale;
      vec3 id = floor(p);
      vec3 f = fract(p) - 0.5;
      float rnd = hash31(id + float(layer) * 19.3);
      if (rnd > 0.965) {
        vec3 offset = (vec3(hash31(id * 1.7), hash31(id * 2.3), hash31(id * 3.1)) - 0.5) * 0.55;
        float d = length(f - offset);
        float star = smoothstep(0.18, 0.0, d) * smoothstep(0.965, 1.0, rnd);
        vec3 starCol = mix(vec3(0.85, 0.9, 1.0), vec3(1.0, 0.86, 0.62), hash31(id * 5.1));
        col += starCol * star * (1.2 + deflection * 2.4);
      }
    }
    // Subtle warm lensed cosmic dust band
    float dust = fbm(vec2(atan(dir.z, dir.x) * 3.0, dir.y * 5.0));
    col += vec3(0.28, 0.16, 0.07) * pow(dust, 3.0) * deflection * 1.4;
    return col;
  }

  void main() {
    vec3 ro = uLocalCam;
    vec3 rd = normalize(vLocalPos - uLocalCam);

    // Cinematic Gargantua tilt of the accretion plane
    ro.yz = rot2(0.16) * ro.yz;
    rd.yz = rot2(0.16) * rd.yz;
    ro.xy = rot2(-0.22) * ro.xy;
    rd.xy = rot2(-0.22) * rd.xy;

    // Bounding sphere R = 3.2
    float R = 3.2;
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
    vec3 initRd = rd;

    // Exact General Relativity Schwarzschild geodesic parameters
    float rs = 0.31;
    float horizonR = rs * 1.05;
    float diskIn = 0.68;
    float diskOut = 2.75;

    vec3 hVec = cross(p, vel);
    float h2 = dot(hVec, hVec);

    vec3 glow = vec3(0.0);
    float hitHorizon = 0.0;
    float minR = 10.0;

    for (int i = 0; i < 64; i++) {
      float r = length(p);
      minR = min(minR, r);

      if (r < horizonR) {
        hitHorizon = 1.0;
        break;
      }
      if (r > R + 0.15 && dot(p, vel) > 0.0) {
        break;
      }

      // Adaptive step: ultra-fine near photon sphere & disk, fast outside
      float dt = clamp(r * 0.095, 0.024, 0.16);
      dt = min(dt, max(0.02, abs(p.y) * 0.42 + 0.022));

      // Exact GR null geodesic bending: a = -1.5 * rs * h^2 * p / r^5
      float r2 = r * r + 0.0005;
      vec3 acc = -1.5 * rs * h2 * p / (r2 * r2 * r);
      vel = normalize(vel + acc * dt);
      vec3 nextP = p + vel * dt;

      // Exact crossing of the accretion disk plane (y = 0) captures front + lensed upper/lower arches
      if ((p.y > 0.0 && nextP.y <= 0.0) || (p.y < 0.0 && nextP.y >= 0.0)) {
        float frac = abs(p.y) / max(abs(p.y - nextP.y), 0.0001);
        vec3 hitP = mix(p, nextP, frac);
        float radial = length(hitP.xz);

        if (radial > diskIn && radial < diskOut) {
          float normR = clamp((radial - diskIn) / (diskOut - diskIn), 0.0, 1.0);
          float radialEnv = smoothstep(0.0, 0.06, normR) * pow(1.0 - normR, 1.45);

          float ang = atan(hitP.z, hitP.x);
          float swirl = ang + 4.4 / (radial + 0.25) - uTime * 0.52;
          float turb = fbm(vec2(normR * 8.5 - uTime * 0.14, swirl * 2.4));
          float rings = 0.58 + 0.42 * sin(normR * 34.0 - swirl * 1.4 + turb * 4.2);
          float density = radialEnv * (0.42 + 0.68 * turb * rings);

          // Relativistic Doppler beaming (approaching side hotter & brighter)
          vec3 tangent = normalize(vec3(-hitP.z, 0.0, hitP.x));
          float doppler = 0.65 + 0.65 * clamp(dot(tangent, -initRd), -1.0, 1.0);

          float hotInner = exp(-normR * 5.2);
          vec3 deepCopper = mix(vec3(0.55, 0.15, 0.03), vec3(0.42, 0.14, 0.03), uLightMode);
          vec3 moltenAmber = mix(vec3(0.96, 0.56, 0.16), vec3(0.84, 0.42, 0.08), uLightMode);
          vec3 whiteGold = mix(vec3(1.0, 0.96, 0.86), vec3(1.0, 0.84, 0.52), uLightMode);

          vec3 diskCol = mix(deepCopper, moltenAmber, smoothstep(0.06, 0.72, turb * (1.0 - normR * 0.35)));
          diskCol = mix(diskCol, whiteGold, clamp(hotInner * 1.15 + smoothstep(0.62, 0.95, turb * doppler) * 0.55, 0.0, 1.0));

          glow += diskCol * density * doppler * 1.45;
        }
      }

      // Soft volumetric corona haze along the disk plane for cinematic thickness
      float radial = length(p.xz);
      float diskHalfH = mix(0.04, 0.16, clamp((radial - diskIn) / 1.9, 0.0, 1.0));
      if (radial > diskIn && radial < diskOut && abs(p.y) < diskHalfH * 2.2) {
        float vertical = exp(-(p.y * p.y) / (diskHalfH * diskHalfH * 0.6));
        float normR = clamp((radial - diskIn) / (diskOut - diskIn), 0.0, 1.0);
        float env = vertical * smoothstep(0.0, 0.08, normR) * pow(1.0 - normR, 1.9);
        float ang = atan(p.z, p.x);
        float turb = fbm(vec2(normR * 6.0 - uTime * 0.1, ang * 2.0 + 3.2 / (radial + 0.3) - uTime * 0.45));
        vec3 hazeCol = mix(vec3(0.85, 0.42, 0.1), vec3(1.0, 0.9, 0.72), exp(-normR * 5.0));
        glow += hazeCol * env * (0.4 + 0.6 * turb) * dt * 2.2;
      }

      // Crisp inner photon sphere ring right at r = 1.5 * rs
      float photonR = rs * 1.52;
      float photonBand = exp(-abs(r - photonR) * 32.0);
      vec3 photonCol = mix(vec3(1.0, 0.9, 0.72), vec3(0.95, 0.58, 0.16), uLightMode);
      glow += photonCol * photonBand * dt * 1.35;

      p = nextP;
    }

    // Measure actual gravitational light deflection for background lensing
    float deflection = clamp(length(vel - initRd) * 1.3, 0.0, 1.8);
    float edgeFade = smoothstep(R, 1.5, minR);

    if (hitHorizon < 0.5 && deflection > 0.05 && uLightMode < 0.5) {
      vec3 bentStars = lensedStarfield(vel, deflection);
      glow += bentStars * edgeFade;
    }

    // Grazing Einstein ring shimmer
    float einstein = exp(-abs(minR - rs * 1.55) * 20.0) * (1.0 - hitHorizon);
    vec3 einsteinCol = mix(vec3(1.0, 0.92, 0.76), vec3(0.9, 0.52, 0.14), uLightMode);
    glow += einsteinCol * einstein * 0.48;

    vec3 color = vec3(1.0) - exp(-glow * 1.15);
    float lum = max(color.r, max(color.g, color.b));
    if (uLightMode > 0.01) {
      float wellR = clamp((minR - horizonR) / (R - horizonR), 0.0, 1.0);
      float ang2 = atan(p.y, p.x);
      float spiralCoord = ang2 + 4.8 / (minR + 0.18) + uTime * 0.65;
      float infallNoise = fbm(vec2(minR * 4.5 + uTime * 0.55, spiralCoord * 2.2));
      float infallStreaks = smoothstep(0.32, 0.85, infallNoise) * pow(1.0 - wellR, 1.5);

      float shadowWell = pow(1.0 - wellR, 1.05) * 1.15 + infallStreaks * 0.55;
      float lightAlpha = clamp(hitHorizon + max(shadowWell, smoothstep(0.015, 0.62, lum) * 0.98), 0.0, 1.0);

      vec3 darkVoid = vec3(0.01, 0.01, 0.012);
      vec3 shadowTint = mix(vec3(0.018, 0.015, 0.014), vec3(0.32, 0.16, 0.04), clamp(infallStreaks * 0.85, 0.0, 1.0));
      vec3 lightCol = mix(shadowTint, color, clamp(lum * 1.35, 0.0, 1.0));
      if (hitHorizon > 0.5) {
        lightCol = mix(darkVoid, color, clamp(lum * 0.95, 0.0, 1.0));
      }

      float darkAlpha = clamp(hitHorizon + smoothstep(0.012, 0.62, lum), 0.0, 1.0);
      vec3 darkCol = hitHorizon > 0.5
        ? mix(vec3(0.01, 0.01, 0.016), color, clamp(lum * 1.35, 0.0, 1.0))
        : color;

      vec3 finalCol = mix(darkCol, lightCol, uLightMode);
      float finalAlpha = mix(darkAlpha, lightAlpha, uLightMode);
      if (finalAlpha < 0.004) discard;
      gl_FragColor = vec4(finalCol, finalAlpha);
      return;
    }

    float alpha = clamp(hitHorizon + smoothstep(0.012, 0.62, lum), 0.0, 1.0);
    vec3 finalCol = hitHorizon > 0.5
      ? mix(vec3(0.01, 0.01, 0.016), color, clamp(lum * 1.35, 0.0, 1.0))
      : color;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(finalCol, alpha);
  }
`;

function GargantuaBlackHole({ isLight }: { isLight: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const localCam = useMemo(() => new THREE.Vector3(), []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uLocalCam: { value: new THREE.Vector3(0, 0, 7) },
      uLightMode: { value: 0 },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!meshRef.current || !matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uLightMode.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uLightMode.value,
      isLight ? 1 : 0,
      Math.min(1, delta * 6),
    );
    localCam.copy(state.camera.position);
    meshRef.current.worldToLocal(localCam);
    matRef.current.uniforms.uLocalCam.value.copy(localCam);
  });

  return (
    <group>
      {/* Black hole's accretion disk illuminates every surrounding 3D sphere */}
      <pointLight position={[0, 0, 0]} intensity={9.5} color="#f5b864" distance={14} decay={1.6} />
      <mesh ref={meshRef} renderOrder={2}>
        <sphereGeometry args={[3.2, 40, 40]} />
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
    </group>
  );
}

function InteractiveSubNode({
  sub,
  cluster,
  glowTexture,
  isZoomed,
  clusterHovered,
  onSubHover,
}: {
  sub: SubNode;
  cluster: ClusterConfig;
  glowTexture: THREE.CanvasTexture | null;
  isZoomed: boolean;
  clusterHovered: boolean;
  onSubHover: (hovered: boolean) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Sprite>(null);

  const active = hovered || isZoomed || clusterHovered;
  const idleColor = useMemo(() => new THREE.Color("#443d35"), []);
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
      const targetScale = hovered ? 1.75 : isZoomed ? 1.25 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), k);
      const mat = meshRef.current.material as THREE.MeshPhysicalMaterial;
      mat.color.lerp(hovered ? whiteColor : active ? accentColor : idleColor, k);
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        hovered ? 2.6 : active ? 0.85 : 0.08,
        k,
      );
    }
    if (glowRef.current) {
      const s = hovered ? sub.size * 11 : active ? sub.size * 5.5 : sub.size * 2;
      glowRef.current.scale.lerp(new THREE.Vector3(s, s, 1), k);
      const mat = glowRef.current.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, hovered ? 0.92 : active ? 0.35 : 0, k);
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
      {glowTexture && (
        <sprite ref={glowRef} scale={[sub.size * 2, sub.size * 2, 1]}>
          <spriteMaterial
            map={glowTexture}
            color={cluster.accent}
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}
      {/* True 3D shaded sphere (no Saturn rings) */}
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
        <sphereGeometry args={[sub.size, 28, 28]} />
        <meshPhysicalMaterial
          color="#443d35"
          emissive={cluster.accent}
          emissiveIntensity={0.06}
          metalness={0.35}
          roughness={0.24}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {(isZoomed || hovered) && (
        <Html center zIndexRange={[30, 10]} style={{ pointerEvents: "none" }}>
          <div className="relative">
            {isZoomed && (
              <span
                className={`ml-3.5 inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 font-ui text-[10.5px] font-medium tracking-tight backdrop-blur-md transition-colors ${
                  hovered
                    ? "border-accent/60 bg-[#08070a]/92 text-white"
                    : "border-white/15 bg-[#08070a]/78 text-[#f5f2eb]"
                }`}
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
                <div className="mt-1 font-serif text-[14px] text-[#f5f2eb]">{sub.label}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-[#a19b90]">{sub.detail}</div>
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
  const ambientMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ambientInstRef = useRef<THREE.InstancedMesh>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didLongPressRef = useRef(false);

  const hovered = centerHovered || subHoveredCount > 0;
  const highlighted = hovered || isZoomed;

  const pos = useMemo<[number, number, number]>(
    () => [Math.cos(cluster.phase) * radius, Math.sin(cluster.phase) * radius, 0],
    [cluster.phase, radius],
  );

  const { subNodes, ambientDots, spokeGeometry } = useMemo(() => {
    const subs: SubNode[] = cluster.items.map((item, idx) => {
      const baseAngle = (idx / cluster.items.length) * Math.PI * 2 + seededUnit(seed * 13 + idx) * 0.45;
      const dist = 0.25 + seededUnit(seed * 29 + idx * 5) * 0.25;
      const z = (seededUnit(seed * 41 + idx * 7) - 0.5) * 0.14;
      return {
        id: `${cluster.id}-${idx}`,
        label: item.label,
        detail: item.detail,
        metric: item.metric,
        href: item.href ?? cluster.href,
        angle: baseAngle,
        dist,
        z,
        size: 0.032 + seededUnit(seed * 53 + idx * 3) * 0.012,
      };
    });

    const amb: { pos: THREE.Vector3; scale: number }[] = [];
    const linePts: THREE.Vector3[] = [];
    const origin = new THREE.Vector3(0, 0, 0);

    subs.forEach((s) => {
      linePts.push(origin, new THREE.Vector3(Math.cos(s.angle) * s.dist, Math.sin(s.angle) * s.dist, s.z));
    });

    for (let i = 0; i < 34; i += 1) {
      const a = seededUnit(seed * 71 + i * 3.1) * Math.PI * 2;
      const d = 0.14 + Math.pow(seededUnit(seed * 83 + i * 5.3), 0.72) * 0.48;
      const v = new THREE.Vector3(Math.cos(a) * d * 1.22, Math.sin(a) * d * 0.88, (seededUnit(seed * 97 + i) - 0.5) * 0.16);
      amb.push({ pos: v, scale: 0.01 + seededUnit(seed * 101 + i) * 0.015 });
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

  const idleColor = useMemo(() => new THREE.Color("#524a40"), []);
  const accentColor = useMemo(() => new THREE.Color(cluster.accent), [cluster.accent]);

  useFrame((_, delta) => {
    const k = Math.min(1, delta * 9);
    if (clusterSpinRef.current) {
      clusterSpinRef.current.rotation.z += delta * (isZoomed ? 0.035 : hovered ? 0.16 : 0.075);
      const targetScale = isZoomed ? 1.48 : hovered ? 1.18 : 1;
      clusterSpinRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), k);
    }
    if (orbRef.current) {
      const s = centerHovered ? 1.35 : isZoomed ? 1.22 : 1;
      orbRef.current.scale.lerp(new THREE.Vector3(s, s, s), k);
    }
    if (haloRef.current) {
      const s = highlighted ? 1.18 : 0.38;
      haloRef.current.scale.lerp(new THREE.Vector3(s, s, 1), k);
      const mat = haloRef.current.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, highlighted ? 0.88 : 0.18, k);
    }
    if (spokeMatRef.current) {
      spokeMatRef.current.opacity = THREE.MathUtils.lerp(
        spokeMatRef.current.opacity,
        isZoomed ? 0.52 : hovered ? 0.44 : 0.07,
        k,
      );
    }
    if (ambientMatRef.current) {
      ambientMatRef.current.color.lerp(highlighted ? accentColor : idleColor, k);
      ambientMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        ambientMatRef.current.emissiveIntensity,
        highlighted ? 0.78 : 0.05,
        k,
      );
      ambientMatRef.current.opacity = THREE.MathUtils.lerp(
        ambientMatRef.current.opacity,
        anyZoomed && !isZoomed ? 0.25 : 0.95,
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
            opacity={0.07}
            depthWrite={false}
          />
        </lineSegments>

        {/* 3D shaded ambient spheres */}
        <instancedMesh ref={ambientInstRef} args={[undefined, undefined, ambientDots.length]}>
          <sphereGeometry args={[1, 18, 18]} />
          <meshStandardMaterial
            ref={ambientMatRef}
            color="#524a40"
            emissive={cluster.accent}
            emissiveIntensity={0.04}
            metalness={0.35}
            roughness={0.3}
            transparent
            opacity={0.95}
          />
        </instancedMesh>

        {subNodes.map((sub) => (
          <InteractiveSubNode
            key={sub.id}
            sub={sub}
            cluster={cluster}
            glowTexture={glowTexture}
            isZoomed={isZoomed}
            clusterHovered={centerHovered}
            onSubHover={(h) => setSubHoveredCount((c) => Math.max(0, c + (h ? 1 : -1)))}
          />
        ))}
      </group>

      {glowTexture && (
        <sprite ref={haloRef} scale={[0.34, 0.34, 1]}>
          <spriteMaterial
            map={glowTexture}
            color={cluster.accent}
            transparent
            opacity={0.16}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}

      {/* Primary 3D glossy shaded sphere hub (no Saturn ring) */}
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
        <sphereGeometry args={[0.078, 32, 32]} />
        <meshPhysicalMaterial
          color={centerHovered ? "#fff7ed" : "#261f18"}
          emissive={cluster.accent}
          emissiveIntensity={centerHovered ? 2.4 : highlighted ? 1.15 : 0.25}
          metalness={0.42}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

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
              <div className="mt-1 font-serif text-[14.5px] text-[#f5f2eb]">{cluster.title}</div>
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
          <torusGeometry args={[orbit.radius, 0.0032, 8, 220]} />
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

function AmbientOrbitalSpheres() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 58;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const orbs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        radius: 1.9 + seededUnit(i * 17 + 3) * 3.15,
        angle: seededUnit(i * 29 + 7) * Math.PI * 2,
        speed: (0.018 + seededUnit(i * 41 + 11) * 0.045) * (i % 2 === 0 ? 1 : -1),
        yOffset: (seededUnit(i * 53 + 13) - 0.5) * 0.65,
        size: 0.016 + Math.pow(seededUnit(i * 67 + 19), 2.1) * 0.036,
      })),
    [],
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i += 1) {
      const o = orbs[i];
      const a = o.angle + t * o.speed;
      dummy.position.set(Math.cos(a) * o.radius, Math.sin(a) * o.radius, o.yOffset);
      dummy.scale.setScalar(o.size);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group rotation={[1.32, 0.1, -0.12]}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 20, 20]} />
        <meshPhysicalMaterial
          color="#4b4034"
          emissive="#c47f2a"
          emissiveIntensity={0.1}
          metalness={0.45}
          roughness={0.24}
          clearcoat={0.85}
        />
      </instancedMesh>
    </group>
  );
}

const starVertex = `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * (0.9 + fract(aPhase) * 1.4) + aPhase * 6.2831);
    vAlpha = twinkle;
    gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPos.z, 1.0));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const starFragment = `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.14, d);
    gl_FragColor = vec4(uColor, core * vAlpha * uOpacity);
  }
`;

function Starfield({ isLight }: { isLight: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const count = 720;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (seededUnit(i + 1) - 0.5) * 22;
      positions[i * 3 + 1] = (seededUnit((i + 1) * 2.3) - 0.5) * 12;
      positions[i * 3 + 2] = (seededUnit((i + 1) * 3.7) - 0.5) * 10 - 3;
      const bright = seededUnit(i * 7.1 + 3) > 0.86;
      sizes[i] = bright
        ? 1.55 + seededUnit(i * 11.3) * 1.35
        : 0.65 + seededUnit(i * 5.7) * 0.85;
      phases[i] = seededUnit(i * 13.7 + 9);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return geo;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
      uColor: { value: new THREE.Color("#f7ebd5") },
      uOpacity: { value: 0.82 },
    }),
    [],
  );

  useFrame((state, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.004;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      matRef.current.uniforms.uColor.value.set(isLight ? "#5a4632" : "#f7ebd5");
      matRef.current.uniforms.uOpacity.value = isLight ? 0.34 : 0.85;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={starVertex}
        fragmentShader={starFragment}
        transparent
        depthWrite={false}
        blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

function OrbitalSystem({
  zoomedClusterId,
  zoomTarget,
  mouseRef,
  isLight,
  onSelectCluster,
}: {
  zoomedClusterId: string | null;
  zoomTarget: THREE.Vector3 | null;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isLight: boolean;
  onSelectCluster: (id: string, worldPos: THREE.Vector3) => void;
}) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const parallaxGroupRef = useRef<THREE.Group>(null);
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
    // Subtle pointer-driven parallax so nodes stay effortless to click
    if (parallaxGroupRef.current) {
      const mx = zoomedClusterId ? 0 : mouseRef.current.x;
      const my = zoomedClusterId ? 0 : mouseRef.current.y;
      const pLerp = Math.min(1, delta * 2.4);
      parallaxGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        parallaxGroupRef.current.rotation.y,
        mx * 0.055,
        pLerp,
      );
      parallaxGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        parallaxGroupRef.current.rotation.x,
        -my * 0.038,
        pLerp,
      );
      parallaxGroupRef.current.position.x = THREE.MathUtils.lerp(
        parallaxGroupRef.current.position.x,
        mx * 0.045,
        pLerp,
      );
      parallaxGroupRef.current.position.y = THREE.MathUtils.lerp(
        parallaxGroupRef.current.position.y,
        (isWide ? -0.04 : -0.32) + my * 0.032,
        pLerp,
      );
    }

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
      <Starfield isLight={isLight} />
      <group ref={parallaxGroupRef} position={[0, isWide ? -0.04 : -0.32, 0]} scale={scale}>
        <GargantuaBlackHole isLight={isLight} />
        <AmbientOrbitalSpheres />
        {ambientRings.map((ring) => (
          <mesh key={ring.radius} rotation={ring.tilt}>
            <torusGeometry args={[ring.radius, 0.0022, 8, 220]} />
            <meshBasicMaterial
              color={isLight ? "#8c5319" : ring.color}
              transparent
              opacity={isLight ? ring.opacity * 1.9 : ring.opacity}
            />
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

export function HeroScene({
  theme = "dark",
  onZoomChange,
}: {
  theme?: "dark" | "light";
  onZoomChange?: (zoomed: boolean) => void;
}) {
  const isLight = theme === "light";
  const [zoomedClusterId, setZoomedClusterId] = useState<string | null>(null);
  const [zoomTarget, setZoomTarget] = useState<THREE.Vector3 | null>(null);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    onZoomChange?.(zoomedClusterId !== null);
  }, [zoomedClusterId, onZoomChange]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        mouseRef.current.x = 0;
        mouseRef.current.y = 0;
      }}
    >
      {/* In light mode, localized dark gravity well bleeds organically beyond hero bounds */}
      {isLight && !zoomedClusterId && (
        <div
          className="pointer-events-none absolute -bottom-44 -top-24 inset-x-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 58% at 72% 46%, rgba(4,4,5,0.98) 0%, rgba(6,5,5,0.92) 22%, rgba(12,9,7,0.62) 42%, rgba(20,15,11,0.22) 64%, transparent 88%)",
          }}
        />
      )}
      <Canvas
        frameloop={inView ? "always" : "never"}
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
        <ambientLight intensity={isLight ? 0.55 : 0.2} />
        <directionalLight position={[6, 5, 6]} intensity={isLight ? 1.65 : 1.35} color="#fff2dc" />
        <directionalLight position={[-6, -3, -4]} intensity={0.45} color="#7c4a1d" />
        <OrbitalSystem
          zoomedClusterId={zoomedClusterId}
          zoomTarget={zoomTarget}
          mouseRef={mouseRef}
          isLight={isLight}
          onSelectCluster={(id, worldPos) => {
            setZoomedClusterId(id);
            setZoomTarget(worldPos.clone());
          }}
        />
      </Canvas>

      {!isLight && (
        <>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at 72% 50%, rgba(232,162,70,0.065), transparent 52%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28"
            style={{
              background: "linear-gradient(to bottom, rgba(5,5,7,0.7), transparent)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36"
            style={{
              background: "linear-gradient(to top, #050507, transparent)",
            }}
          />
        </>
      )}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 transition-opacity duration-300 lg:w-[42%] ${zoomedClusterId ? "opacity-25" : "opacity-100"
          }`}
        style={{
          background: isLight
            ? "linear-gradient(to right, rgba(245,241,232,0.92) 0%, rgba(245,241,232,0.5) 55%, transparent 100%)"
            : "linear-gradient(to right, rgba(5,5,7,0.85), rgba(5,5,7,0.38), transparent)",
        }}
      />

      {zoomedCluster ? (
        <div className="absolute bottom-7 right-7 z-20 flex items-center gap-2">
          <a
            href={zoomedCluster.href}
            className="font-ui inline-flex items-center gap-1.5 rounded-full border border-accent-muted bg-surface-strong px-3.5 py-1.5 text-[11px] text-accent-soft backdrop-blur-md transition hover:border-accent"
          >
            Jump to {zoomedCluster.label}
          </a>
          <button
            type="button"
            onClick={resetZoom}
            className="font-ui inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-surface-strong bg-surface-strong px-3.5 py-1.5 text-[11px] text-[var(--foreground)] backdrop-blur-md transition hover:border-accent"
          >
            Esc · Back to orbit
          </button>
        </div>
      ) : (
        <p className="font-ui pointer-events-none absolute bottom-7 right-7 z-10 hidden items-center gap-2 rounded-full border border-surface bg-surface-strong px-3.5 py-1.5 text-[11px] tracking-wide text-muted backdrop-blur-md sm:inline-flex">
          <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
          Click or hold a node to zoom · Drag to orbit
        </p>
      )}
    </div>
  );
}
