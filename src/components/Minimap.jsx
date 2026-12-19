import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

const BUILDINGS = [
  { name: 'LexAI', x: -10, z: -18, color: '#7c3aed' },
  { name: 'HireHub', x: 10, z: -18, color: '#2563eb' },
  { name: 'CS Tutor AI', x: -10, z: -30, color: '#059669' },
  { name: 'SnapURL', x: 10, z: -30, color: '#d97706' },
  { name: 'FraudShield', x: 0, z: -42, color: '#e11d48' },
]

const MAP_SIZE = 160
const WORLD_RANGE = 60

function worldToMap(x, z) {
  const mx = ((x + WORLD_RANGE) / (WORLD_RANGE * 2)) * MAP_SIZE
  const mz = ((z + 15) / (WORLD_RANGE + 15)) * MAP_SIZE
  return { mx, mz }
}

export function MinimapCanvas() {
  const canvasRef = useRef()
  const { camera } = useThree()

  useFrame(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, MAP_SIZE, MAP_SIZE)

    // Background
    ctx.fillStyle = 'rgba(0,0,0,0.85)'
    ctx.beginPath()
    ctx.roundRect(0, 0, MAP_SIZE, MAP_SIZE, 8)
    ctx.fill()

    // Border
    ctx.strokeStyle = '#4f6ef7'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.roundRect(0, 0, MAP_SIZE, MAP_SIZE, 8)
    ctx.stroke()

    // Road
    const roadX = MAP_SIZE / 2
    ctx.fillStyle = '#222'
    ctx.fillRect(roadX - 4, 0, 8, MAP_SIZE)

    // Center line
    ctx.fillStyle = '#4f6ef7'
    ctx.fillRect(roadX - 0.5, 0, 1, MAP_SIZE)

    // Plaza
    const plaza = worldToMap(0, 0)
    ctx.fillStyle = '#1a1a3e'
    ctx.beginPath()
    ctx.arc(plaza.mx, plaza.mz, 10, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#4f6ef7'
    ctx.lineWidth = 0.5
    ctx.stroke()

    // Buildings
    BUILDINGS.forEach(({ x, z, color, name }) => {
      const { mx, mz } = worldToMap(x, z)
      ctx.fillStyle = color
      ctx.fillRect(mx - 5, mz - 5, 10, 10)

      // Building label
      ctx.fillStyle = '#fff'
      ctx.font = '7px monospace'
      ctx.fillText(name, mx + 7, mz + 3)
    })

    // Player dot
    const { mx, mz } = worldToMap(camera.position.x, camera.position.z)
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.arc(mx, mz, 3, 0, Math.PI * 2)
    ctx.fill()

    // Player direction indicator
    const dir = new (require('three').Vector3)(0, 0, -1)
    dir.applyQuaternion(camera.quaternion)
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(mx, mz)
    ctx.lineTo(mx + dir.x * 8, mz + dir.z * 8)
    ctx.stroke()
  })

  return (
    <canvas
      ref={canvasRef}
      width={MAP_SIZE}
      height={MAP_SIZE}
      style={{ display: 'block' }}
    />
  )
}

export default function Minimap() {
  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      zIndex: 50,
      borderRadius: '10px',
      overflow: 'hidden',
      boxShadow: '0 0 20px rgba(79,110,247,0.3)',
    }}>
      <div style={{
        background: 'rgba(0,0,0,0.9)',
        padding: '0.4rem 0.6rem',
        fontSize: '0.6rem',
        color: '#4f6ef7',
        fontFamily: 'monospace',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        borderBottom: '1px solid #111',
      }}>
        ◉ Map
      </div>
      <canvas
        id="minimap-canvas"
        width={MAP_SIZE}
        height={MAP_SIZE}
        style={{ display: 'block' }}
      />
    </div>
  )
}