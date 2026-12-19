import { useState, useEffect, useRef } from 'react'
import { Text } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Global state to communicate between Canvas and outside
let _onOpen = null
let _onFound = null
export function registerCallbacks(onOpen, onFound) {
  _onOpen = onOpen
  _onFound = onFound
}

function BenchScene({ nearTrap }) {
  return (
    <group>
      <mesh position={[0, 3, -5]}>
        <cylinderGeometry args={[0.15, 0.15, 6, 8]} />
        <meshStandardMaterial color="#f5c842" emissive="#f5c842" emissiveIntensity={3} />
      </mesh>
      <pointLight position={[0, 3, -5]} color="#f5c842" intensity={2} distance={10} />
      <mesh position={[0, 0.4, -5]}>
        <boxGeometry args={[2.5, 0.15, 0.7]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0, 0.9, -5.3]}>
        <boxGeometry args={[2.5, 0.6, 0.1]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[-1, 0.2, -5]}>
        <boxGeometry args={[0.1, 0.4, 0.7]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[1, 0.2, -5]}>
        <boxGeometry args={[0.1, 0.4, 0.7]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0, 0.02, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.5, 1.5]} />
        <meshStandardMaterial color="#4a3000" />
      </mesh>
      <mesh position={[0, 0.03, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.7, 0.85, 32]} />
        <meshStandardMaterial color="#f5c842" emissive="#f5c842" emissiveIntensity={nearTrap ? 3 : 1} />
      </mesh>
      <Text position={[0, 4.5, -5]} fontSize={0.35} color="#f5c842" anchorX="center" outlineWidth={0.02} outlineColor="#000">
        🪑 Secret Bench
      </Text>
      {nearTrap && (
        <Text position={[0, 2, -4]} fontSize={0.3} color="#ffffff" anchorX="center" outlineWidth={0.02} outlineColor="#000">
          Press F to enter secret room
        </Text>
      )}
    </group>
  )
}

function UndergroundRoom3D() {
  const { camera } = useThree()
  const [nearTrap, setNearTrap] = useState(false)
  const nearRef = useRef(false)
  const trapdoorPos = new THREE.Vector3(0, 0, -5)

  useFrame(() => {
    const dist = camera.position.distanceTo(trapdoorPos)
    const isNear = dist < 5
    setNearTrap(isNear)
    nearRef.current = isNear
  })

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'KeyF' && nearRef.current) {
        document.exitPointerLock()
        if (_onFound) _onFound('underground')
        if (_onOpen) _onOpen()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return <BenchScene nearTrap={nearTrap} />
}

function CatCompanion3D() {
  const catRef = useRef()
  const { camera } = useThree()
  const posRef = useRef(new THREE.Vector3(8, 0, 2))
  const dirRef = useRef(new THREE.Vector3(1, 0, 0))
  const timeRef = useRef(0)
  const followTimeRef = useRef(0)
  const foundRef = useRef(false)

  useFrame((_, delta) => {
    if (!catRef.current) return
    timeRef.current += delta

    const playerPos = camera.position
    const dist = playerPos.distanceTo(posRef.current)

    if (dist < 8) {
      // Player is close — cat runs ahead leading them
      followTimeRef.current += delta

      // Direction away from player
      const awayDir = posRef.current.clone().sub(playerPos)
      awayDir.y = 0
      awayDir.normalize()

      // Move cat forward in world (-Z direction) while drifting sideways
      const leadDir = new THREE.Vector3(
        awayDir.x * 0.3,
        0,
        -1
      ).normalize()

      posRef.current.addScaledVector(leadDir, delta * 2)

      if (followTimeRef.current > 30 && !foundRef.current) {
        foundRef.current = true
        if (_onFound) _onFound('cat')
      }
    } else {
      // Wander slowly when player is far
      followTimeRef.current = 0
      if (timeRef.current > 2) {
        timeRef.current = 0
        dirRef.current.set(
          (Math.random() - 0.5) * 2, 0,
          (Math.random() - 0.5) * 2
        ).normalize()
      }
      posRef.current.addScaledVector(dirRef.current, delta * 1)
    }

    posRef.current.x = THREE.MathUtils.clamp(posRef.current.x, -20, 20)
    posRef.current.z = THREE.MathUtils.clamp(posRef.current.z, -60, 12)
    catRef.current.position.copy(posRef.current)

    // Rotate cat to face movement direction
    if (dirRef.current.length() > 0) {
      catRef.current.rotation.y = Math.atan2(dirRef.current.x, dirRef.current.z)
    }
  })

  return (
    <group ref={catRef}>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.6]} />
        <meshStandardMaterial color="#aaa" />
      </mesh>
      <mesh position={[0, 0.45, 0.2]}>
        <boxGeometry args={[0.3, 0.3, 0.3]} />
        <meshStandardMaterial color="#aaa" />
      </mesh>
      <mesh position={[-0.08, 0.48, 0.36]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0.08, 0.48, 0.36]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={2} />
      </mesh>
      <pointLight color="#00ff88" intensity={0.5} distance={3} />
      <Text position={[0, 1.2, 0]} fontSize={0.22} color="#00ff88" anchorX="center" outlineWidth={0.02} outlineColor="#000">
        Follow me... 🐱
      </Text>
    </group>
  )
}

// This goes INSIDE Canvas
export function EasterEggsCanvas() {
  return (
    <>
      <UndergroundRoom3D />
      <CatCompanion3D />
    </>
  )
}

function SecretRoomPanel({ onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'rgba(0,0,0,0.96)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'monospace',
      overflowY: 'auto',
      padding: '2rem',
    }}>
      <div style={{
        maxWidth: '600px', width: '90%',
        border: '1px solid #4a3000',
        borderRadius: '16px',
        padding: '2.5rem',
        background: '#0a0500',
        boxShadow: '0 0 60px rgba(255,100,0,0.2)',
      }}>

        <div style={{ fontSize: '1.5rem', color: '#f5c842', fontWeight: 'bold', marginBottom: '0.3rem' }}>
          💀 Yogashri's Dev Graveyard
        </div>
        <div style={{ fontSize: '0.65rem', color: '#444', marginBottom: '2rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          Secret Room · You actually explored. Respect. 🫡
        </div>

        {/* Funny coding moments */}
        <div style={{ fontSize: '0.65rem', color: '#f5c842', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          🐛 Real Things That Happened To Me
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
          {[
            {
              icon: ';',
              title: 'The Semicolon Incident',
              desc: '2 hours of debugging. Stack Overflow. Crying internally. It was a missing semicolon. I felt personally attacked by punctuation.',
            },
            {
              icon: '👻',
              title: 'It Was Working. I Promise.',
              desc: 'Code worked perfectly. Showed someone. Opened it again. Blank screen. No errors. Just vibes. The code knew.',
            },
            {
              icon: '✋',
              title: 'I Am Not Touching This.',
              desc: 'Changed one line. Didn\'t like it. Changed it back. Still didn\'t like it. Said "I\'m leaving it." Left it. Came back at 2am and fixed it perfectly because I cannot let things be imperfect. Ever.',
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{
              padding: '1rem',
              border: '1px solid #1a0a00',
              borderRadius: '8px',
              background: 'rgba(255,100,0,0.02)',
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
            }}>
              <div style={{ fontSize: '1.2rem', minWidth: '2rem', textAlign: 'center', color: '#ff6644', fontWeight: 'bold' }}>{icon}</div>
              <div>
                <div style={{ fontSize: '0.82rem', color: '#ff6644', marginBottom: '0.3rem', fontWeight: 'bold' }}>{title}</div>
                <div style={{ fontSize: '0.73rem', color: '#555', lineHeight: 1.75, fontStyle: 'italic' }}>"{desc}"</div>
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.78rem', color: '#333', lineHeight: 1.9, marginBottom: '2rem', borderTop: '1px solid #1a0a00', paddingTop: '1.5rem' }}>
          Every developer has a graveyard and a blooper reel. 🪦<br />
          The fact that you found this room means you're the kind of person who explores every corner.<br />
          <span style={{ color: '#f5c842' }}>That's exactly the kind of developer worth hiring.</span>
        </p>

        <button onClick={onClose} style={{
          padding: '0.75rem 2rem',
          background: '#f5c842',
          border: 'none', borderRadius: '8px',
          color: '#000', fontSize: '0.8rem',
          fontWeight: '700', cursor: 'pointer',
          letterSpacing: '0.1em', textTransform: 'uppercase',
          width: '100%',
        }}>
          Leave the Graveyard ↑
        </button>
      </div>
    </div>
  )
}
function AchievementToast({ egg }) {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 4000)
    return () => clearTimeout(t)
  }, [egg])

  if (!visible) return null

  const messages = {
    underground: { icon: '🪦', title: 'Secret Found!', desc: 'You discovered the dev graveyard' },
    cat: { icon: '🐱', title: 'Cat Friend!', desc: 'You followed the cat long enough!' },
  }

  const msg = messages[egg]
  if (!msg) return null

  return (
    <div style={{
      position: 'fixed', top: '2rem', right: '2rem',
      background: 'rgba(0,0,0,0.9)', border: '1px solid #f5c842',
      borderRadius: '12px', padding: '1rem 1.5rem',
      color: 'white', zIndex: 300, fontFamily: 'monospace',
      boxShadow: '0 0 20px rgba(245,200,66,0.3)',
      animation: 'slideIn 0.3s ease',
    }}>
      <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{msg.icon}</div>
      <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#f5c842' }}>{msg.title}</div>
      <div style={{ fontSize: '0.7rem', color: '#888', marginTop: '0.2rem' }}>{msg.desc}</div>
      <style>{`@keyframes slideIn { from { transform: translateX(100px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
    </div>
  )
}

// This goes OUTSIDE Canvas
export default function EasterEggs() {
  const [found, setFound] = useState([])
  const [roomOpen, setRoomOpen] = useState(false)

  useEffect(() => {
    registerCallbacks(
      () => setRoomOpen(true),
      (egg) => setFound((prev) => prev.includes(egg) ? prev : [...prev, egg])
    )
  }, [])

  return (
    <>
      {found.length > 0 && <AchievementToast egg={found[found.length - 1]} />}
      {roomOpen && <SecretRoomPanel onClose={() => setRoomOpen(false)} />}
    </>
  )
}