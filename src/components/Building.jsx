import { useState, useEffect, useRef } from 'react'
import { Text } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../store'

function CyberpunkBuilding({ color }) {
  const timeRef = useRef(0)
  const windowRefs = useRef([])

  useFrame((_, delta) => {
    timeRef.current += delta
    windowRefs.current.forEach((ref, i) => {
      if (ref) {
        ref.material.emissiveIntensity = 0.3 + Math.sin(timeRef.current * 2 + i) * 0.2
      }
    })
  })

  const windows = []
  for (let x = -1; x <= 1; x++) {
    for (let y = 1; y <= 5; y++) {
      windows.push({ x: x * 0.9, y: y * 0.9 + 0.5 })
    }
  }

  return (
    <group>
      {/* Main tower base */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[4, 0.8, 3]} />
        <meshStandardMaterial color="#050508" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Main tower body */}
      <mesh position={[0, 4, 0]} castShadow>
        <boxGeometry args={[3.5, 6, 2.5]} />
        <meshStandardMaterial color="#080810" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Glowing vertical edge strips */}
      {[-1.76, 1.76].map((x) => (
        <mesh key={x} position={[x, 4, 0]}>
          <boxGeometry args={[0.06, 6.5, 2.6]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
        </mesh>
      ))}

      {/* Top edge glow */}
      <mesh position={[0, 7.1, 0]}>
        <boxGeometry args={[3.6, 0.06, 2.6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
      </mesh>

      {/* Glass facade */}
      <mesh position={[0, 4, 1.27]}>
        <boxGeometry args={[3.4, 5.8, 0.04]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.05}
          metalness={0.95}
          roughness={0}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Windows */}
      {windows.map(({ x, y }, i) => (
        <mesh
          key={i}
          ref={el => windowRefs.current[i] = el}
          position={[x, y, 1.29]}
        >
          <boxGeometry args={[0.5, 0.5, 0.02]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            metalness={0.9}
            roughness={0}
          />
        </mesh>
      ))}

      {/* Horizontal floor lines */}
      {[2, 3.5, 5, 6.5].map((y) => (
        <mesh key={y} position={[0, y, 1.28]}>
          <boxGeometry args={[3.5, 0.04, 0.02]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* Antenna */}
      <mesh position={[0, 7.8, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 1.5, 8]} />
        <meshStandardMaterial color="#333" metalness={0.9} />
      </mesh>

      {/* Antenna tip glow */}
      <mesh position={[0, 8.6, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={5} />
      </mesh>

      {/* Ground glow */}
      <pointLight position={[0, 0.5, 2]} color={color} intensity={1.5} distance={6} />

      {/* Neon door frame */}
      <mesh position={[0, 0.9, 1.27]}>
        <boxGeometry args={[0.9, 1.6, 0.03]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Door frame outline */}
      {[[-0.5, 0.9], [0.5, 0.9]].map(([dx, dy], i) => (
        <mesh key={i} position={[dx, dy, 1.28]}>
          <boxGeometry args={[0.04, 1.7, 0.02]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} />
        </mesh>
      ))}

      {/* Ground reflection puddle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2]}>
        <circleGeometry args={[2, 1, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.15}
          metalness={1}
          roughness={0}
        />
      </mesh>
    </group>
  )
}

export default function Building({ position, color, name, description, techStack, url }) {
  const [nearby, setNearby] = useState(false)
  const [veryClose, setVeryClose] = useState(false)
  const { camera } = useThree()
  const buildingPos = new THREE.Vector3(...position)
  const nearbyRef = useRef(false)
  const setActiveProject = useStore((s) => s.setActiveProject)
  const timeRef = useRef(0)
  const ringRef = useRef()

  useFrame((_, delta) => {
    timeRef.current += delta
    const dist = camera.position.distanceTo(buildingPos)
    setNearby(dist < 16)
    setVeryClose(dist < 9)
    nearbyRef.current = dist < 16

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.5
      ringRef.current.position.y = 9.5 + Math.sin(timeRef.current * 1.5) * 0.3
    }
  })

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'KeyE' && nearbyRef.current) {
        document.exitPointerLock()
        setActiveProject({ name, description, techStack, url, color })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [name, description, techStack, url, color, setActiveProject])

  return (
    <group position={position}>
      <CyberpunkBuilding color={color} />

      {/* Floating ring above building */}
      <mesh ref={ringRef} position={[0, 9.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.04, 16, 64]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} />
      </mesh>

      {/* Project name */}
      <Text
        position={[0, 10.5, 0]}
        fontSize={0.5}
        color={color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#000"
      >
        {name}
      </Text>

      {/* Description when nearby */}
      {nearby && (
        <Text
          position={[0, 9.7, 0]}
          fontSize={0.25}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000033"
          maxWidth={7}
        >
          {description}
        </Text>
      )}

      {/* Press E when very close */}
      {veryClose && (
        <Text
          position={[0, 9.1, 0]}
          fontSize={0.28}
          color="#00ffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000"
        >
          Press E to explore →
        </Text>
      )}
    </group>
  )
}