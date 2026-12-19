import { Text } from '@react-three/drei'

export default function ComingSoon({ position }) {
  return (
    <group position={position}>
      {/* Fenced base */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[5, 1, 4]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Scaffolding poles */}
      {[-2, 2].map((x) => (
        <group key={x}>
          <mesh position={[x, 3, -1.5]}>
            <cylinderGeometry args={[0.08, 0.08, 5, 8]} />
            <meshStandardMaterial color="#f5a623" metalness={0.8} />
          </mesh>
          <mesh position={[x, 3, 1.5]}>
            <cylinderGeometry args={[0.08, 0.08, 5, 8]} />
            <meshStandardMaterial color="#f5a623" metalness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Horizontal bars */}
      {[1, 3, 5].map((y) => (
        <mesh key={y} position={[0, y, -1.5]}>
          <boxGeometry args={[4.2, 0.08, 0.08]} />
          <meshStandardMaterial color="#f5a623" metalness={0.8} />
        </mesh>
      ))}

      {/* Warning stripes */}
      <mesh position={[0, 1.2, 2.05]}>
        <boxGeometry args={[5, 0.4, 0.05]} />
        <meshStandardMaterial color="#f5a623" />
      </mesh>

      {/* Sign */}
      <mesh position={[0, 3.5, 2.1]}>
        <boxGeometry args={[3.5, 1.2, 0.08]} />
        <meshStandardMaterial color="#111" metalness={0.5} />
      </mesh>

      {/* Glow border on sign */}
      <mesh position={[0, 3.5, 2.12]}>
        <boxGeometry args={[3.6, 1.3, 0.02]} />
        <meshStandardMaterial color="#f5a623" emissive="#f5a623" emissiveIntensity={0.5} />
      </mesh>

      <Text
        position={[0, 3.7, 2.2]}
        fontSize={0.35}
        color="#f5a623"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000"
      >
        Coming Soon
      </Text>

      <Text
        position={[0, 3.2, 2.2]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000"
      >
        Next project in progress...
      </Text>

      {/* Glow light */}
      <pointLight position={[0, 3, 3]} color="#f5a623" intensity={1} distance={6} />
    </group>
  )
}