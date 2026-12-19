import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Stars() {
  const meshRef = useRef()
  const specialStarRef = useRef()

  const { positions, count } = useMemo(() => {
    const count = 2000
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 150 + Math.random() * 50
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) // only upper hemisphere
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return { positions, count }
  }, [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0001
    }
    if (specialStarRef.current) {
      // Pulsing special star
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.5 + 1
      specialStarRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group>
      {/* Star field */}
      <points ref={meshRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.5}
          color="#ffffff"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Special bright star — easter egg */}
      <mesh
        ref={specialStarRef}
        position={[30, 80, -100]}
        onClick={() => alert('🌟 You found the secret star! Yogashri built this entire world from scratch.')}
      >
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffdd88"
          emissiveIntensity={3}
        />
      </mesh>
    </group>
  )
}