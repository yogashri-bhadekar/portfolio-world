import { useRef, useState } from 'react'
import { Text, Sphere } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function NPC() {
  const { camera } = useThree()
  const [nearby, setNearby] = useState(false)
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const npcPos = new THREE.Vector3(0, 0, 8)
  const groupRef = useRef()
  const glowRef = useRef()
  const timeRef = useRef(0)

  const dialogues = [
    "Welcome to Yogashri's portfolio 👋",
    "BSc CS student · KC College Mumbai",
    "Walk around to explore 8 projects!",
    "Press E near a building to learn more.",
    "Follow the cat for a secret... 🐱",
  ]

  useFrame((_, delta) => {
    timeRef.current += delta

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(timeRef.current * 1.5) * 0.2 + 1.5
      groupRef.current.rotation.y += delta * 0.5
    }

    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = 1.5 + Math.sin(timeRef.current * 3) * 0.5
    }

    const dist = camera.position.distanceTo(npcPos)
    setNearby(dist < 8)
  })

  return (
    <group position={[0, 0, 8]}>
      {/* Holographic base ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.8, 1, 32]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} transparent opacity={0.6} />
      </mesh>

      {/* Vertical light beam */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.05, 0.5, 4, 16, 1, true]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1} transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {/* Holographic orb body */}
      <group ref={groupRef} position={[0, 1.5, 0]}>
        {/* Outer shell */}
        <mesh>
          <icosahedronGeometry args={[0.5, 1]} />
          <meshStandardMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={0.5}
            transparent
            opacity={0.2}
            wireframe
          />
        </mesh>

        {/* Inner glow orb */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={2}
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* Orbiting ring */}
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[0.55, 0.02, 8, 32]} />
          <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={3} />
        </mesh>
      </group>

      {/* Point light from NPC */}
      <pointLight position={[0, 1.5, 0]} color="#00ffff" intensity={2} distance={8} />

      {/* Name label */}
      <Text
        position={[0, 3.5, 0]}
        fontSize={0.3}
        color="#00ffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000"
      >
        GUIDE.AI
      </Text>

      {/* Dialogue */}
      {nearby && (
        <>
          <Text
            position={[0, 4.2, 0]}
            fontSize={0.25}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000033"
            maxWidth={5}
          >
            {dialogues[dialogueIndex]}
          </Text>
          <Text
            position={[0, 3.9, 0]}
            fontSize={0.18}
            color="#00ffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#000"
          >
            [ Click to continue ]
          </Text>
          {/* Invisible click mesh */}
          <mesh
            position={[0, 1.5, 0]}
            onClick={() => setDialogueIndex((i) => (i + 1) % dialogues.length)}
          >
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial transparent opacity={0} />
          </mesh>
        </>
      )}
    </group>
  )
}