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

type WorkflowKey = "intake" | "qualify" | "booking" | "crm";

const WORKFLOW_NODES: Record<
  WorkflowKey,
  {
    step: string;
    title: string;
    metric: string;
    detail: string;
    pos: [number, number, number];
    target: [number, number, number];
  }
> = {
  intake: {
    step: "01",
    title: "60s Lead Intake",
    metric: "WhatsApp · Web · Portals",
    detail: "Replies in <60s using your approved listing & project knowledge.",
    pos: [-2.55, 1.45, 0.85],
    target: [-0.45, 0.85, 0.2],
  },
  qualify: {
    step: "02",
    title: "Buyer Screening",
    metric: "Budget · Timeline · Fit",
    detail: "Filters out unready inquiries before booking advisor time.",
    pos: [2.5, 1.75, 0.65],
    target: [0.35, 1.35, 0.1],
  },
  booking: {
    step: "03",
    title: "Viewing Sync",
    metric: "Live Calendar Lock",
    detail: "Books confirmed property tours & sends automated reminders.",
    pos: [0.05, 2.85, -1.6],
    target: [0.0, 2.05, 0.0],
  },
  crm: {
    step: "04",
    title: "CRM & Follow-Up",
    metric: "Zero Manual Entry",
    detail: "Logs summaries, reactivates cold leads & updates pipeline.",
    pos: [0.0, 0.35, 2.35],
    target: [0.0, 0.2, 0.55],
  },
};

function TravelingPulse({
  start,
  end,
  mid,
  speed = 0.55,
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
    meshRef.current.position.copy(curve.getPoint(t));
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[active ? 0.068 : 0.042, 16, 16]} />
      <meshStandardMaterial
        color="#FFFFFF"
        emissive="#FFFFFF"
        emissiveIntensity={active ? 2.0 : 0.9}
      />
    </mesh>
  );
}

function MonochromePropertyComplex({
  activeNode,
  onSelectNode,
}: {
  activeNode: WorkflowKey;
  onSelectNode: (node: WorkflowKey) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y =
      Math.sin(clock.getElapsedTime() * 0.22) * 0.16 - 0.35;
  });

  const floorLevels = [-0.25, 0.15, 0.55, 0.95, 1.35, 1.75];

  return (
    <group ref={groupRef} position={[0, -0.55, 0]}>
      {/* Dark Architectural Plinth */}
      <mesh position={[0, -0.42, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.5, 0.16, 2.9]} />
        <meshStandardMaterial color="#0D0D10" roughness={0.65} metalness={0.2} />
        <Edges threshold={15} color="#3F3F46" />
      </mesh>

      {/* Crisp White Perimeter Trim */}
      <mesh position={[0, -0.33, 0]}>
        <boxGeometry args={[3.15, 0.025, 2.55]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Main Primary Real Estate Tower */}
      <group position={[0, 0.85, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.15, 2.35, 1.15]} />
          <meshPhysicalMaterial
            color="#111114"
            roughness={0.24}
            metalness={0.35}
            clearcoat={0.7}
            clearcoatRoughness={0.2}
          />
          <Edges threshold={15} color="#D4D4D8" />
        </mesh>

        {/* Illuminated White Floor Strata */}
        {floorLevels.map((yOffset, i) => {
          const highlighted =
            (activeNode === "intake" && i <= 1) ||
            (activeNode === "qualify" && i >= 2 && i <= 3) ||
            (activeNode === "booking" && i >= 4) ||
            (activeNode === "crm" && i === 0);
          return (
            <mesh key={yOffset} position={[0, yOffset - 0.75, 0]}>
              <boxGeometry args={[1.18, 0.045, 1.18]} />
              <meshStandardMaterial
                color={highlighted ? "#FFFFFF" : "#52525B"}
                emissive="#FFFFFF"
                emissiveIntensity={highlighted ? 1.15 : 0.12}
              />
            </mesh>
          );
        })}

        {/* Penthouse Crown */}
        <mesh position={[0, 1.32, 0]} castShadow>
          <boxGeometry args={[0.78, 0.28, 0.78]} />
          <meshStandardMaterial color="#18181B" roughness={0.3} />
          <Edges threshold={15} color="#FFFFFF" />
        </mesh>
      </group>

      {/* Left Commercial Wing */}
      <group position={[-0.94, 0.32, 0.25]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.85, 1.3, 0.9]} />
          <meshPhysicalMaterial
            color="#0B0B0E"
            roughness={0.28}
            metalness={0.3}
            clearcoat={0.5}
          />
          <Edges threshold={15} color="#A1A1AA" />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <boxGeometry args={[0.87, 0.04, 0.92]} />
          <meshStandardMaterial
            color={activeNode === "intake" ? "#FFFFFF" : "#71717A"}
            emissive="#FFFFFF"
            emissiveIntensity={activeNode === "intake" ? 1.0 : 0.15}
          />
        </mesh>
      </group>

      {/* Right Residential Pavilion */}
      <group position={[0.96, 0.5, -0.18]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.82, 1.65, 0.85]} />
          <meshPhysicalMaterial
            color="#0D0D10"
            roughness={0.24}
            metalness={0.3}
            clearcoat={0.5}
          />
          <Edges threshold={15} color="#A1A1AA" />
        </mesh>
        <mesh position={[0, 0.86, 0]}>
          <boxGeometry args={[0.84, 0.04, 0.87]} />
          <meshStandardMaterial
            color={activeNode === "qualify" ? "#FFFFFF" : "#71717A"}
            emissive="#FFFFFF"
            emissiveIntensity={activeNode === "qualify" ? 1.0 : 0.15}
          />
        </mesh>
      </group>

      {/* Orbiting 3D Workflow Nodes */}
      {(Object.keys(WORKFLOW_NODES) as WorkflowKey[]).map((key, idx) => {
        const node = WORKFLOW_NODES[key];
        const isSelected = activeNode === key;
        const mid: [number, number, number] = [
          (node.pos[0] + node.target[0]) / 2,
          Math.max(node.pos[1], node.target[1]) + 0.52,
          (node.pos[2] + node.target[2]) / 2,
        ];

        return (
          <group key={key}>
            <QuadraticBezierLine
              start={node.pos}
              end={node.target}
              mid={mid}
              color={isSelected ? "#FFFFFF" : "#52525B"}
              lineWidth={isSelected ? 2.0 : 1.0}
              dashed={!isSelected}
              dashScale={8}
            />

            <TravelingPulse
              start={node.pos}
              end={node.target}
              mid={mid}
              speed={0.48}
              offset={idx * 0.25}
              active={isSelected}
            />

            <Float speed={2.0} rotationIntensity={0.2} floatIntensity={0.3}>
              <group position={node.pos}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectNode(key);
                  }}
                >
                  <octahedronGeometry args={[isSelected ? 0.18 : 0.13, 0]} />
                  <meshStandardMaterial
                    color="#FFFFFF"
                    emissive="#FFFFFF"
                    emissiveIntensity={isSelected ? 0.9 : 0.25}
                    roughness={0.2}
                    metalness={0.3}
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
                    className={`pointer-events-auto whitespace-nowrap border px-2.5 py-1.5 text-left transition-all ${
                      isSelected
                        ? "border-white bg-white text-black shadow-lg scale-105"
                        : "border-white/25 bg-black/90 text-white hover:border-white/60"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider leading-none">
                      <span
                        className={
                          isSelected ? "text-neutral-600" : "text-neutral-400"
                        }
                      >
                        {node.step}
                      </span>
                      <span>{node.title}</span>
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-[9px] leading-none ${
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

export default function Monochrome3DScene() {
  const [activeNode, setActiveNode] = useState<WorkflowKey>("intake");
  const current = WORKFLOW_NODES[activeNode];

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] lg:h-[500px] border border-white/15 bg-black overflow-hidden">
      {/* Subtle monochrome grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_70%)] pointer-events-none"
      />

      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 border border-white/25 bg-black/85 backdrop-blur px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          Interactive 3D System Twin
        </div>

        <div className="pointer-events-auto inline-flex flex-wrap border border-white/20 bg-black/85 backdrop-blur p-0.5">
          {(Object.keys(WORKFLOW_NODES) as WorkflowKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveNode(key)}
              className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                activeNode === key
                  ? "bg-white text-black font-bold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {WORKFLOW_NODES[key].step} {WORKFLOW_NODES[key].title}
            </button>
          ))}
        </div>
      </div>

      {/* WebGL Canvas */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4.3, 2.75, 5.1], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.95} />
        <hemisphereLight intensity={0.75} color="#FFFFFF" groundColor="#18181B" />
        <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />
        <pointLight position={[-4, 3, -2]} intensity={1.2} color="#FFFFFF" />

        <Suspense fallback={null}>
          <MonochromePropertyComplex
            activeNode={activeNode}
            onSelectNode={setActiveNode}
          />
          <ContactShadows
            position={[0, -0.98, 0]}
            opacity={0.45}
            scale={8}
            blur={2.2}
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

      {/* Bottom Active Node Telemetry Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 border border-white/15 bg-black/90 backdrop-blur-md px-4 py-2.5">
        <div className="flex items-center gap-2.5 text-xs">
          <span className="inline-flex h-5 px-1.5 items-center justify-center bg-white font-mono text-[10px] font-bold text-black">
            {current.step}
          </span>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
            {current.title}:
          </span>
          <span className="text-neutral-300">{current.detail}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          Drag to orbit 360°
        </span>
      </div>
    </div>
  );
}
