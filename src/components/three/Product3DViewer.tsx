'use client';

import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

export type ModelType = 'jacket' | 'sneaker' | 'watch' | 'bag' | 'sunglasses';

interface HotspotData {
  label: string;
  detail: string;
}

const HOTSPOTS: Record<ModelType, HotspotData[]> = {
  jacket: [
    { label: '3-Layer Ripstop', detail: 'Water-repellent Japanese nylon with breathable membrane.' },
    { label: 'Magnetic Closure', detail: 'Concealed fidlock hardware for seamless silhouette.' },
  ],
  sneaker: [
    { label: 'Nitrogen Sole', detail: 'High-rebound Pebax® foam engineered for zero-gravity stride.' },
    { label: '3D-Knitted Upper', detail: 'Seamless anatomical fit with recycled eucalyptus yarn.' },
  ],
  watch: [
    { label: 'Sapphire Crystal', detail: 'Scratch-proof domed glass with OLED hybrid display.' },
    { label: 'Grade-5 Titanium', detail: 'Ultra-lightweight brushed chassis with biometric sensors.' },
  ],
  bag: [
    { label: 'Italian Calfskin', detail: 'Vegetable-tanned full-grain leather with matte finish.' },
    { label: 'Modular Strap', detail: 'Detachable aircraft-grade aluminum hardware.' },
  ],
  sunglasses: [
    { label: 'Acoustic Temple', detail: 'Open-ear beamforming audio built into titanium arms.' },
    { label: 'Polarized Nylon', detail: 'UV400 anti-reflective optical clarity.' },
  ],
};

function ProductMesh({
  modelType,
  colorHex,
}: {
  modelType: ModelType;
  colorHex: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.1) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {modelType === 'jacket' && (
        <group>
          <mesh castShadow>
            <cylinderGeometry args={[0.45, 0.62, 1.35, 40]} />
            <meshPhysicalMaterial color={colorHex} roughness={0.5} sheen={0.9} sheenColor="#ffffff" />
          </mesh>
          <mesh position={[0, 0.58, 0]} castShadow>
            <capsuleGeometry args={[0.24, 0.78, 16, 32]} />
            <meshPhysicalMaterial color={colorHex} roughness={0.5} sheen={0.9} />
          </mesh>
          <mesh position={[0, 0.72, 0.06]} rotation={[0.18, 0, 0]} castShadow>
            <torusGeometry args={[0.25, 0.07, 20, 40]} />
            <meshStandardMaterial color="#18181B" roughness={0.4} />
          </mesh>
        </group>
      )}

      {modelType === 'sneaker' && (
        <group rotation={[0.1, -0.4, 0]}>
          <mesh position={[0, -0.25, 0]} castShadow>
            <boxGeometry args={[1.3, 0.22, 0.56]} />
            <meshStandardMaterial color="#F5F2EB" roughness={0.35} />
          </mesh>
          <mesh position={[-0.08, 0.05, 0]} castShadow>
            <boxGeometry args={[1.05, 0.42, 0.48]} />
            <meshPhysicalMaterial color={colorHex} roughness={0.55} sheen={0.7} />
          </mesh>
          <mesh position={[-0.48, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.22, 0.35, 24]} />
            <meshStandardMaterial color="#18181B" roughness={0.4} />
          </mesh>
        </group>
      )}

      {modelType === 'watch' && (
        <group rotation={[0.2, 0.3, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.52, 0.52, 0.16, 48]} />
            <meshStandardMaterial color="#D6C7B2" metalness={0.85} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0, 0.085]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.45, 0.45, 0.02, 48]} />
            <meshStandardMaterial color={colorHex} metalness={0.3} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, -0.02]} castShadow>
            <boxGeometry args={[0.38, 1.75, 0.08]} />
            <meshStandardMaterial color="#18181B" roughness={0.5} />
          </mesh>
        </group>
      )}

      {modelType === 'bag' && (
        <group>
          <mesh castShadow>
            <boxGeometry args={[1.1, 0.85, 0.38]} />
            <meshPhysicalMaterial color={colorHex} roughness={0.42} clearcoat={0.2} />
          </mesh>
          <mesh position={[0, 0.52, 0]} castShadow>
            <torusGeometry args={[0.26, 0.04, 16, 32, Math.PI]} />
            <meshStandardMaterial color="#18181B" metalness={0.6} roughness={0.25} />
          </mesh>
        </group>
      )}

      {modelType === 'sunglasses' && (
        <group>
          <mesh position={[-0.36, 0, 0.1]} castShadow>
            <boxGeometry args={[0.56, 0.34, 0.06]} />
            <meshPhysicalMaterial color={colorHex} roughness={0.15} metalness={0.5} transmission={0.35} />
          </mesh>
          <mesh position={[0.36, 0, 0.1]} castShadow>
            <boxGeometry args={[0.56, 0.34, 0.06]} />
            <meshPhysicalMaterial color={colorHex} roughness={0.15} metalness={0.5} transmission={0.35} />
          </mesh>
          <mesh position={[0, 0.06, 0.1]}>
            <boxGeometry args={[0.22, 0.06, 0.05]} />
            <meshStandardMaterial color="#18181B" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[-0.64, 0.04, -0.35]}>
            <boxGeometry args={[0.04, 0.05, 0.9]} />
            <meshStandardMaterial color="#18181B" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0.64, 0.04, -0.35]}>
            <boxGeometry args={[0.04, 0.05, 0.9]} />
            <meshStandardMaterial color="#18181B" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function Product3DViewer({
  modelType = 'jacket',
  colorHex = '#18181B',
  showHotspots = true,
}: {
  modelType?: ModelType;
  colorHex?: string;
  showHotspots?: boolean;
}) {
  const [activeHotspot, setActiveHotspot] = useState<number>(0);
  const hotspots = HOTSPOTS[modelType] || HOTSPOTS.jacket;

  return (
    <div className="w-full h-full min-h-[380px] relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#F5F2EB] via-[#EAE4DC] to-[#E4DFF0] border border-zinc-200/70">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.4, 3.2], fov: 40 }}>
        <ambientLight intensity={0.75} />
        <spotLight position={[4, 5, 4]} angle={0.4} penumbra={1} intensity={2.2} castShadow />
        <pointLight position={[-3, 2, -2]} intensity={1.3} color="#B4A7D6" />

        <ProductMesh modelType={modelType} colorHex={colorHex} />

        <ContactShadows position={[0, -0.95, 0]} opacity={0.32} scale={6} blur={2} />
        <Environment preset="studio" />
        <OrbitControls enablePan={false} minDistance={2} maxDistance={5.5} autoRotate autoRotateSpeed={1.4} />
      </Canvas>

      {/* Safe HTML Overlay for Hotspots (avoids React 19 drei Html unmount race) */}
      {showHotspots && (
        <div className="absolute top-4 left-4 right-4 flex flex-col items-start gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-2 pointer-events-auto">
            {hotspots.map((spot, idx) => (
              <button
                key={spot.label}
                type="button"
                onClick={() => setActiveHotspot(idx)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer border ${
                  activeHotspot === idx
                    ? 'bg-zinc-950 text-[#F5F2EB] border-zinc-950 shadow-md'
                    : 'bg-white/80 text-zinc-800 border-zinc-200 hover:bg-white'
                }`}
              >
                + {spot.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {hotspots[activeHotspot] && (
              <motion.div
                key={`${modelType}-${activeHotspot}`}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="max-w-xs bg-zinc-950/90 text-white px-4 py-2.5 rounded-2xl text-xs backdrop-blur-md border border-white/10 shadow-xl"
              >
                <p className="font-semibold text-[#B4A7D6] uppercase tracking-wider text-[10px]">
                  {hotspots[activeHotspot].label}
                </p>
                <p className="text-zinc-200 mt-0.5 leading-relaxed">{hotspots[activeHotspot].detail}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="absolute bottom-4 left-4 pointer-events-none bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[11px] font-medium text-zinc-700 border border-zinc-200/60">
        Drag to rotate 360° • Scroll to zoom
      </div>
    </div>
  );
}
