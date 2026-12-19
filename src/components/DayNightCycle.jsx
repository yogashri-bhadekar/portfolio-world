export default function DayNightCycle() {
  return (
    <>
      {/* Dark stormy sky — no sun */}
      <color attach="background" args={['#020208']} />
      <fog attach="fog" args={['#020208', 20, 120]} />
      <ambientLight intensity={0.08} color="#0a0a2e" />
      <directionalLight
        position={[10, 20, 10]}
        intensity={0.2}
        color="#1a1a4e"
        castShadow
      />
      {/* Subtle purple overhead light */}
      <pointLight position={[0, 30, 0]} color="#1a0033" intensity={0.5} distance={200} />
    </>
  )
}