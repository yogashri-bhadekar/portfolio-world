function NeonLamp({ position, color }) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 3, 0]}>
        <cylinderGeometry args={[0.04, 0.06, 6, 8]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Horizontal arm */}
      <mesh position={[0.5, 5.8, 0]} rotation={[0, 0, -Math.PI / 8]}>
        <cylinderGeometry args={[0.03, 0.03, 1.2, 8]} />
        <meshStandardMaterial color="#111" metalness={0.9} />
      </mesh>
      {/* Neon light orb */}
      <mesh position={[0.9, 5.5, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={4} />
      </mesh>
      <pointLight position={[0.9, 5.5, 0]} color={color} intensity={2} distance={12} />

      {/* Ground reflection puddle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.9, 0.01, 0]}>
        <circleGeometry args={[0.8, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.2}
          metalness={1}
          roughness={0}
        />
      </mesh>
    </group>
  )
}

function FloatingRing({ position, color }) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.05, 16, 64]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} />
      </mesh>
      <pointLight color={color} intensity={1} distance={8} />
    </group>
  )
}

function NeonSign({ position, text, color }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[3, 0.6, 0.05]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[3.1, 0.7, 0.02]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} transparent opacity={0.3} />
      </mesh>
      <pointLight color={color} intensity={0.5} distance={5} />
    </group>
  )
}

export default function Environment() {
  return (
    <group>
      {/* Neon lamp posts — alternating colors */}
      {[
        { z: -8, color: '#00ffff' },
        { z: -16, color: '#ff00ff' },
        { z: -24, color: '#00ffff' },
        { z: -32, color: '#ff00ff' },
        { z: -40, color: '#00ffff' },
        { z: -48, color: '#ff00ff' },
        { z: -56, color: '#00ffff' },
      ].map(({ z, color }) => (
        <group key={z}>
          <NeonLamp position={[5.5, 0, z]} color={color} />
          <NeonLamp position={[-5.5, 0, z]} color={color} />
        </group>
      ))}

      {/* Floating rings above buildings */}
      <FloatingRing position={[-10, 12, -18]} color="#7c3aed" />
      <FloatingRing position={[10, 12, -18]} color="#2563eb" />
      <FloatingRing position={[-10, 12, -30]} color="#059669" />
      <FloatingRing position={[10, 12, -30]} color="#d97706" />
      <FloatingRing position={[0, 12, -42]} color="#e11d48" />
      <FloatingRing position={[-12, 12, -54]} color="#0891b2" />
      <FloatingRing position={[12, 12, -54]} color="#8b5cf6" />
      <FloatingRing position={[0, 12, -66]} color="#f59e0b" />

      {/* Ambient neon lights throughout world */}
      <pointLight position={[0, 5, 0]} color="#00ffff" intensity={0.5} distance={30} />
      <pointLight position={[0, 5, -35]} color="#ff00ff" intensity={0.3} distance={40} />
      <pointLight position={[0, 5, -66]} color="#00ffff" intensity={0.3} distance={40} />
    </group>
  )
}