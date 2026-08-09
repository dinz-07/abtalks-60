import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function hexToRgba(hex: string, alpha: number) {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

function Glow({ color, size, opacity }: { color: string; size: number; opacity: number }) {
  const map = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const ctx = c.getContext('2d')
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
      g.addColorStop(0, hexToRgba(color, 1))
      g.addColorStop(0.3, hexToRgba(color, 0.32))
      g.addColorStop(1, hexToRgba(color, 0))
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 128, 128)
    }
    return new THREE.CanvasTexture(c)
  }, [color])
  return (
    <sprite scale={size}>
      <spriteMaterial map={map} transparent opacity={opacity} depthWrite={false} blending={THREE.AdditiveBlending} />
    </sprite>
  )
}

function Core({ progress, paused }: { progress: number; paused: boolean }) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (!paused && mesh.current) mesh.current.rotation.y += delta * (0.22 + progress * 0.2)
  })
  return (
    <mesh ref={mesh} scale={0.62 + progress * 0.44}>
      <icosahedronGeometry args={[1, 4]} />
      <MeshDistortMaterial
        color="#45e6ff"
        emissive="#2fd4f5"
        emissiveIntensity={0.5 + progress * 2.6}
        roughness={0.12}
        metalness={0.4}
        distort={paused ? 0.25 : 0.28 + progress * 0.16}
        speed={paused ? 0 : 2.4}
      />
    </mesh>
  )
}

function Shell({ progress }: { progress: number }) {
  return (
    <mesh scale={1.32 + progress * 0.22}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#3ee0ff" wireframe transparent opacity={0.05 + progress * 0.05} />
    </mesh>
  )
}

function Ring({
  radius,
  tilt,
  speed,
  color,
  opacity,
  paused,
}: {
  radius: number
  tilt: number
  speed: number
  color: string
  opacity: number
  paused: boolean
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (!paused && ref.current) ref.current.rotation.z += delta * speed
  })
  return (
    <mesh ref={ref} rotation={[tilt, 0.25, 0]}>
      <torusGeometry args={[radius, 0.014, 8, 96]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  )
}

export default function EnergyCore({ progress = 0, charged = false }: { progress?: number; charged?: boolean }) {
  const p = Math.min(Math.max(progress, 0), 1)
  const paused = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const glowBoost = charged ? 0.9 : 0
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={1.7} color="#3ee0ff" />
      <directionalLight position={[-5, -3, -4]} intensity={0.8} color="#8a7bff" />
      <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.5}>
        <Core progress={p} paused={paused} />
        <Shell progress={p} />
        <Ring radius={1.62 + p * 0.1} tilt={1.25} speed={0.32} color="#3ee0ff" opacity={0.55} paused={paused} />
        <Ring radius={1.95 + p * 0.14} tilt={2.05} speed={-0.22} color="#8a7bff" opacity={0.4} paused={paused} />
        <Ring radius={2.3 + p * 0.16} tilt={1.62} speed={0.14} color="#7aa7ff" opacity={0.28} paused={paused} />
        <Sparkles count={70 + Math.round(p * 140)} scale={[4.4, 4.4, 4.4]} size={2.1} speed={paused ? 0 : 0.5} color="#7aa7ff" opacity={0.75} />
        <Sparkles count={28 + Math.round(p * 40)} scale={[5.2, 5.2, 5.2]} size={3.2} speed={paused ? 0 : 0.35} color="#8a7bff" opacity={0.55} />
      </Float>
      <Glow color="#3ee0ff" size={5.6 + p * 1.4 + glowBoost} opacity={0.5 + p * 0.4 + glowBoost * 0.4} />
    </Canvas>
  )
}
