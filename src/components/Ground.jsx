import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function RainSystem() {
  const rainRef = useRef()
  const count = 2000

  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100
    positions[i * 3 + 1] = Math.random() * 50
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100
  }

  useFrame(() => {
    if (!rainRef.current) return
    const pos = rainRef.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] -= 0.5
      if (pos.array[i * 3 + 1] < 0) {
        pos.array[i * 3 + 1] = 50
      }
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={rainRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#aaddff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function PuddleReflection({ position, size, color }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <circleGeometry args={[size, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        transparent
        opacity={0.4}
        metalness={1}
        roughness={0}
      />
    </mesh>
  )
}

export default function Ground() {
  return (
    <group>
      {/* Dark wet ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial
          color="#050508"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Central plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[10, 64]} />
        <meshStandardMaterial
          color="#080810"
          metalness={0.95}
          roughness={0.05}
        />
      </mesh>

      {/* Plaza glow ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[9.5, 10.2, 64]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -35]}>
        <planeGeometry args={[8, 100]} />
        <meshStandardMaterial
          color="#060608"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Road center neon line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -35]}>
        <planeGeometry args={[0.12, 100]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Road edge lines */}
      {[-3.8, 3.8].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.03, -35]}>
          <planeGeometry args={[0.06, 100]} />
          <meshStandardMaterial
            color="#ff00ff"
            emissive="#ff00ff"
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}

      {/* Fountain base */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[2.8, 3, 0.4, 64]} />
        <meshStandardMaterial
          color="#0a0a15"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Fountain water — glowing cyan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.42, 0]}>
        <circleGeometry args={[2.5, 64]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.85}
          metalness={0.9}
          roughness={0}
        />
      </mesh>

      {/* Fountain pillar */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 1.8, 16]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Fountain top orb */}
      <mesh position={[0, 2.2, 0]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={4}
        />
      </mesh>

      {/* Fountain lights */}
      <pointLight position={[0, 1, 0]} color="#00ffff" intensity={3} distance={10} />

      {/* Neon puddles */}
      <PuddleReflection position={[-5, 0.03, -8]} size={1.2} color="#7c3aed" />
      <PuddleReflection position={[6, 0.03, -12]} size={0.8} color="#2563eb" />
      <PuddleReflection position={[-3, 0.03, -22]} size={1} color="#059669" />
      <PuddleReflection position={[5, 0.03, -25]} size={0.7} color="#d97706" />
      <PuddleReflection position={[0, 0.03, -35]} size={1.5} color="#e11d48" />
      <PuddleReflection position={[-8, 0.03, -45]} size={0.9} color="#0891b2" />
      <PuddleReflection position={[8, 0.03, -45]} size={1.1} color="#8b5cf6" />

      {/* Rain */}
      <RainSystem />

      {/* Fog light strips on ground */}
      {[-20, -35, -50].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, z]}>
          <planeGeometry args={[30, 1]} />
          <meshStandardMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={0.2}
            transparent
            opacity={0.08}
          />
        </mesh>
      ))}
    </group>
  )
}