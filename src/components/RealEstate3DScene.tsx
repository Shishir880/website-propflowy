"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Edges,
  Float,
  Html,
  OrbitControls,
  QuadraticBezierLine,
} from "@react-three/drei";
import * as THREE from "three";

type FocusNode = "audit" | "cost" | "bookings";

const NODE_META: Record<
  FocusNode,
  {
    step: string;
    title: string;
    metric: string;
    detail: string;
    pos: [number, number, number];
    target: [number, number, number];
  }
> = {
  audit: {
    step: "01",
    title: "Business Audit",
    metric: "Bottleneck Map",
    detail: "Pinpoints slow replies & manual admin leaks",
    pos: [-2.45, 1.35, 0.9],
    target: [-0.45, 0.9, 0.2],
  },
  cost: {
    step: "02",
    title: "Cost Optimization",
    metric: "Lean Operations",
    detail: "Automates screening & repetitive FAQ work",
    pos: [2.5, 1.65, 0.65],
    target: [0.35, 1.35, 0.1],
  },
  bookings: {
    step: "03",
    title: "Booked Viewings",
    metric: "24/7 Calendar Sync",
    detail: "Locks qualified property tours automatically",
    pos: [0.1, 2.75, -1.55],
    target: [0.0, 2.05, 0.0],
  },
};

function TravelingPulse({
  start,
  end,
  mid,
  speed = 0.6,
  offset = 0,
  active = false,
}: {
  start: [number, number, number];
  end: [number, number, number];
  mid: [number, number, number];
  speed?: number;
  offset?: number;
  active?: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const curve = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...start),
        new THREE.Vector3(...mid),
        new THREE.Vector3(...end)
      ),
    [start, mid, end]
  );

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = (clock.getElapsedTime() * speed + offset) % 1;
    const point = curve.getPoint(t);
    meshRef.current.position.copy(point);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[active ? 0.07 : 0.045, 16, 16]} />
      <meshStandardMaterial
        color="#FFFFFF"
        emissive="#FFFFFF"
        emissiveIntensity={active ? 2.2 : 1.1}
      />
    </mesh>
  );
}

function ArchitecturalComplex({
  activeNode,
  onSelectNode,
}: {
  activeNode: FocusNode;
  onSelectNode: (node: FocusNode) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y =
      Math.sin(clock.getElapsedTime() * 0.25) * 0.14 - 0.35;
  });

  const floorLevels = [-0.25, 0.15, 0.55, 0.95, 1.35, 1.75];

  return (
    <group ref={groupRef} position={[0, -0.55, 0]}>
      {/* Obsidian Architectural Plinth */}
      <mesh position={[0, -0.42, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.4, 0.16, 2.8]} />
        <meshStandardMaterial color="#0D0D0F" roughness={0.45} metalness={0.35} />
        <Edges threshold={15} color="#404048" />
      </mesh>

      {/* Monochrome Perimeter Ring */}
      <mesh position={[0, -0.33, 0]}>
        <boxGeometry args={[3.1, 0.025, 2.5]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={0.35}
          roughness={0.2}
        />
      </mesh>

      {/* Main Primary Real Estate Tower */}
      <group position={[0, 0.85, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.15, 2.35, 1.15]} />
          <meshPhysicalMaterial
            color="#111115"
            roughness={0.2}
            metalness={0.55}
            clearcoat={0.7}
            clearcoatRoughness={0.18}
          />
          <Edges threshold={15} color="#A1A1AA" />
        </mesh>

        {/* Illuminated White Architectural Floor Bands */}
        {floorLevels.map((yOffset, i) => {
          const highlighted =
            (activeNode === "audit" && i <= 1) ||
            (activeNode === "cost" && i >= 2 && i <= 3) ||
            (activeNode === "bookings" && i >= 4);
          return (
            <mesh key={yOffset} position={[0, yOffset - 0.75, 0]}>
              <boxGeometry args={[1.19, 0.048, 1.19]} />
              <meshStandardMaterial
                color={highlighted ? "#FFFFFF" : "#3F3F46"}
                emissive="#FFFFFF"
                emissiveIntensity={highlighted ? 1.3 : 0.12}
                roughness={0.2}
              />
            </mesh>
          );
        })}

        {/* Rooftop Penthouse Crown */}
        <mesh position={[0, 1.32, 0]} castShadow>
          <boxGeometry args={[0.78, 0.3, 0.78]} />
          <meshStandardMaterial color="#18181B" roughness={0.25} metalness={0.5} />
          <Edges threshold={15} color="#FFFFFF" />
        </mesh>
      </group>

      {/* Left Mid-Rise Commercial Wing */}
      <group position={[-0.92, 0.32, 0.25]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.85, 1.3, 0.9]} />
          <meshPhysicalMaterial
            color="#0F0F12"
            roughness={0.25}
            metalness={0.45}
            clearcoat={0.5}
          />
          <Edges threshold={15} color="#71717A" />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <boxGeometry args={[0.88, 0.045, 0.93]} />
          <meshStandardMaterial
            color={activeNode === "audit" ? "#FFFFFF" : "#52525B"}
            emissive="#FFFFFF"
            emissiveIntensity={activeNode === "audit" ? 1.1 : 0.15}
          />
        </mesh>
      </group>

      {/* Right Residential Pavilion */}
      <group position={[0.95, 0.5, -0.18]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.82, 1.65, 0.85]} />
          <meshPhysicalMaterial
            color="#101014"
            roughness={0.22}
            metalness={0.5}
            clearcoat={0.5}
          />
          <Edges threshold={15} color="#71717A" />
        </mesh>
        <mesh position={[0, 0.86, 0]}>
          <boxGeometry args={[0.85, 0.045, 0.88]} />
          <meshStandardMaterial
            color={activeNode === "cost" ? "#FFFFFF" : "#52525B"}
            emissive="#FFFFFF"
            emissiveIntensity={activeNode === "cost" ? 1.1 : 0.15}
          />
        </mesh>
      </group>

      {/* Orbiting 3D Floating Workflow Nodes + Animated Data Splines */}
      {(Object.keys(NODE_META) as FocusNode[]).map((key, idx) => {
        const node = NODE_META[key];
        const isSelected = activeNode === key;
        const mid: [number, number, number] = [
          (node.pos[0] + node.target[0]) / 2,
          Math.max(node.pos[1], node.target[1]) + 0.55,
          (node.pos[2] + node.target[2]) / 2,
        ];

        return (
          <group key={key}>
            <QuadraticBezierLine
              start={node.pos}
              end={node.target}
              mid={mid}
              color={isSelected ? "#FFFFFF" : "#52525B"}
              lineWidth={isSelected ? 2.2 : 1.0}
              dashed={!isSelected}
              dashScale={8}
            />

            <TravelingPulse
              start={node.pos}
              end={node.target}
              mid={mid}
              speed={0.48}
              offset={idx * 0.33}
              active={isSelected}
            />

            <Float speed={2.2} rotationIntensity={0.2} floatIntensity={0.35}>
              <group position={node.pos}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectNode(key);
                  }}
                >
                  <octahedronGeometry args={[isSelected ? 0.19 : 0.14, 0]} />
                  <meshStandardMaterial
                    color={isSelected ? "#FFFFFF" : "#A1A1AA"}
                    emissive="#FFFFFF"
                    emissiveIntensity={isSelected ? 1.1 : 0.25}
                    roughness={0.2}
                    metalness={0.4}
                  />
                </mesh>

                <Html
                  position={[0, 0.28, 0]}
                  center
                  distanceFactor={7}
                  zIndexRange={[20, 0]}
                >
                  <button
                    type="button"
                    onClick={() => onSelectNode(key)}
                    className={`pointer-events-auto whitespace-nowrap border px-2.5 py-1.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-white bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.28)] scale-105"
                        : "border-white/25 bg-black/90 text-white hover:border-white/60"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider leading-none">
                      <span className={isSelected ? "text-neutral-600" : "text-neutral-400"}>
                        {node.step}
                      </span>
                      <span>{node.title}</span>
                    </div>
                    <div
                      className={`mt-1 font-mono text-[9px] uppercase tracking-wider leading-none ${
                        isSelected ? "text-neutral-700" : "text-neutral-400"
                      }`}
                    >
                      {node.metric}
                    </div>
                  </button>
                </Html>
              </group>
            </Float>
          </group>
        );
      })}
    </group>
  );
}

export default function RealEstate3DScene() {
  const [activeNode, setActiveNode] = useState<FocusNode>("audit");
  const current = NODE_META[activeNode];

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] border border-white/15 bg-gradient-to-b from-black via-neutral-950 to-black overflow-hidden">
      {/* Top Interactive HUD */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 border border-white/20 bg-black/85 backdrop-blur px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          3D Pipeline Architecture
        </div>

        <div className="pointer-events-auto inline-flex border border-white/20 bg-black/85 backdrop-blur">
          {(Object.keys(NODE_META) as FocusNode[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveNode(key)}
              className={`cursor-pointer px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] font-bold transition-colors border-r last:border-r-0 border-white/15 ${
                activeNode === key
                  ? "bg-white text-black"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {NODE_META[key].step} {NODE_META[key].title}
            </button>
          ))}
        </div>
      </div>

      {/* WebGL Canvas */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4.2, 2.7, 4.9], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} />
        <hemisphereLight intensity={0.75} color="#FFFFFF" groundColor="#18181B" />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.9}
          color="#FFFFFF"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3, 2, -2]} intensity={0.9} color="#FFFFFF" />

        <Suspense fallback={null}>
          <ArchitecturalComplex
            activeNode={activeNode}
            onSelectNode={setActiveNode}
          />
          <ContactShadows
            position={[0, -0.98, 0]}
            opacity={0.4}
            scale={8}
            blur={2.4}
            far={4}
            color="#000000"
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2.15}
          autoRotate
          autoRotateSpeed={0.55}
        />
      </Canvas>

      {/* Bottom Active Node Callout */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 border border-white/15 bg-black/90 backdrop-blur-md px-4 py-3">
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex h-5 w-5 items-center justify-center bg-white font-mono text-[10px] font-bold text-black">
            {current.step}
          </span>
          <span className="font-mono uppercase tracking-wider font-bold text-white">
            {current.title}:
          </span>
          <span className="text-neutral-300">{current.detail}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
          Drag To Orbit
        </span>
      </div>
    </div>
  );
}
