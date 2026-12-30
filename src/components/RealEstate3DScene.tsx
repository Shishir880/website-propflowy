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
      <sphereGeometry args={[active ? 0.068 : 0.044, 16, 16]} />
      <meshStandardMaterial
        color={active ? "#047857" : "#10B981"}
        emissive="#10B981"
        emissiveIntensity={active ? 1.8 : 1.0}
      />
    </mesh>
  );
}

function ArchitecturalComplex({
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
      Math.sin(clock.getElapsedTime() * 0.24) * 0.16 - 0.35;
  });

  const floorLevels = [-0.25, 0.15, 0.55, 0.95, 1.35, 1.75];

  return (
    <group ref={groupRef} position={[0, -0.55, 0]}>
      {/* Ground Architectural Plinth */}
      <mesh position={[0, -0.42, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.5, 0.16, 2.9]} />
        <meshStandardMaterial color="#F1F7F4" roughness={0.5} metalness={0.05} />
        <Edges threshold={15} color="#CBD5E1" />
      </mesh>

      {/* Emerald Courtyard Trim Ring */}
      <mesh position={[0, -0.33, 0]}>
        <boxGeometry args={[3.15, 0.03, 2.55]} />
        <meshStandardMaterial
          color="#059669"
          emissive="#059669"
          emissiveIntensity={0.25}
          roughness={0.3}
        />
      </mesh>

      {/* Main Primary Real Estate Tower */}
      <group position={[0, 0.85, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.15, 2.35, 1.15]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.2}
            metalness={0.08}
            clearcoat={0.65}
            clearcoatRoughness={0.18}
          />
          <Edges threshold={15} color="#94A3B8" />
        </mesh>

        {/* Emerald Illuminated Floor Bands */}
        {floorLevels.map((yOffset, i) => {
          const highlighted =
            (activeNode === "intake" && i <= 1) ||
            (activeNode === "qualify" && i >= 2 && i <= 3) ||
            (activeNode === "booking" && i >= 4) ||
            (activeNode === "crm" && i === 0);
          return (
            <mesh key={yOffset} position={[0, yOffset - 0.75, 0]}>
              <boxGeometry args={[1.19, 0.052, 1.19]} />
              <meshStandardMaterial
                color={highlighted ? "#059669" : "#A7F3D0"}
                emissive="#10B981"
                emissiveIntensity={highlighted ? 1.0 : 0.22}
                roughness={0.25}
              />
            </mesh>
          );
        })}

        {/* Rooftop Crown */}
        <mesh position={[0, 1.32, 0]} castShadow>
          <boxGeometry args={[0.78, 0.28, 0.78]} />
          <meshStandardMaterial color="#ECFDF5" roughness={0.3} />
          <Edges threshold={15} color="#059669" />
        </mesh>
      </group>

      {/* Left Commercial Wing */}
      <group position={[-0.94, 0.32, 0.25]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.85, 1.3, 0.9]} />
          <meshPhysicalMaterial
            color="#F8FBF9"
            roughness={0.24}
            metalness={0.05}
            clearcoat={0.5}
          />
          <Edges threshold={15} color="#94A3B8" />
        </mesh>
        <mesh position={[0, 0.68, 0]}>
          <boxGeometry args={[0.88, 0.045, 0.93]} />
          <meshStandardMaterial
            color={activeNode === "intake" ? "#059669" : "#6EE7B7"}
            emissive="#10B981"
            emissiveIntensity={activeNode === "intake" ? 0.9 : 0.22}
          />
        </mesh>
      </group>

      {/* Right Residential Pavilion */}
      <group position={[0.96, 0.5, -0.18]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.82, 1.65, 0.85]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.2}
            metalness={0.06}
            clearcoat={0.5}
          />
          <Edges threshold={15} color="#94A3B8" />
        </mesh>
        <mesh position={[0, 0.86, 0]}>
          <boxGeometry args={[0.85, 0.045, 0.88]} />
          <meshStandardMaterial
            color={activeNode === "qualify" ? "#059669" : "#6EE7B7"}
            emissive="#10B981"
            emissiveIntensity={activeNode === "qualify" ? 0.9 : 0.22}
          />
        </mesh>
      </group>

      {/* Orbiting 3D Floating Workflow Nodes */}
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
              color={isSelected ? "#059669" : "#6EE7B7"}
              lineWidth={isSelected ? 2.2 : 1.2}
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

            <Float speed={2.2} rotationIntensity={0.22} floatIntensity={0.35}>
              <group position={node.pos}>
                <mesh
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectNode(key);
                  }}
                >
                  <octahedronGeometry args={[isSelected ? 0.19 : 0.14, 0]} />
                  <meshStandardMaterial
                    color={isSelected ? "#059669" : "#10B981"}
                    emissive="#059669"
                    emissiveIntensity={isSelected ? 0.7 : 0.25}
                    roughness={0.2}
                    metalness={0.2}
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
                    className={`pointer-events-auto whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-left shadow-sm transition-all ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-600 text-white shadow-md scale-105"
                        : "border-emerald-200 bg-white/95 text-slate-900 hover:border-emerald-400"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold leading-none">
                      <span
                        className={
                          isSelected ? "text-emerald-100" : "text-emerald-700"
                        }
                      >
                        {node.step}
                      </span>
                      <span>{node.title}</span>
                    </div>
                    <div
                      className={`mt-0.5 text-[9px] leading-none ${
                        isSelected ? "text-emerald-100" : "text-slate-500"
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
  const [activeNode, setActiveNode] = useState<WorkflowKey>("intake");
  const current = WORKFLOW_NODES[activeNode];

  return (
    <div className="surface-elevated relative w-full h-[400px] sm:h-[460px] lg:h-[500px] rounded-2xl bg-gradient-to-b from-[#F2FBF6] via-white to-[#ECFDF5]/60 overflow-hidden">
      {/* Top Interactive HUD */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/92 backdrop-blur px-3 py-1 text-[11px] font-semibold text-emerald-900 shadow-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Interactive 3D Real Estate AI Twin
        </div>

        <div className="pointer-events-auto inline-flex flex-wrap rounded-lg border border-slate-200 bg-white/92 backdrop-blur p-0.5 shadow-xs">
          {(Object.keys(WORKFLOW_NODES) as WorkflowKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveNode(key)}
              className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-colors ${
                activeNode === key
                  ? "bg-emerald-600 text-white"
                  : "text-slate-600 hover:text-emerald-700"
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
        <ambientLight intensity={1.15} />
        <hemisphereLight
          intensity={0.9}
          color="#FFFFFF"
          groundColor="#D1FAE5"
        />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.55}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3, 2, -2]} intensity={0.85} color="#10B981" />

        <Suspense fallback={null}>
          <ArchitecturalComplex
            activeNode={activeNode}
            onSelectNode={setActiveNode}
          />
          <ContactShadows
            position={[0, -0.98, 0]}
            opacity={0.28}
            scale={8}
            blur={2.4}
            far={4}
            color="#064E3B"
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2.15}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>

      {/* Bottom Active Node Callout */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-xs">
        <div className="flex items-center gap-2.5 text-xs">
          <span className="inline-flex h-5 px-1.5 items-center justify-center rounded bg-emerald-600 font-mono text-[10px] font-semibold text-white">
            {current.step}
          </span>
          <span className="font-semibold text-slate-950">{current.title}:</span>
          <span className="text-slate-600">{current.detail}</span>
        </div>
        <span className="text-[11px] font-medium text-emerald-700">
          Drag to rotate 3D model
        </span>
      </div>
    </div>
  );
}
