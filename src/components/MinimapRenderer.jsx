import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const BUILDINGS = [
  { name: 'LexAI', x: -10, z: -18, color: '#7c3aed' },
  { name: 'HireHub', x: 10, z: -18, color: '#2563eb' },
  { name: 'CS Tutor AI', x: -10, z: -30, color: '#059669' },
  { name: 'SnapURL', x: 10, z: -30, color: '#d97706' },
  { name: 'FraudShield', x: 0, z: -42, color: '#e11d48' },
  { name: 'Campus', x: -12, z: -54, color: '#0891b2' },
  { name: 'Career Coach', x: 12, z: -54, color: '#7c3aed' },
  { name: 'Roaster', x: 0, z: -66, color: '#f59e0b' },
]

const SIZE = 160

// Convert world coords to minimap pixel coords
function toMap(x, z) {
  // World ranges: x from -30 to 30, z from 15 to -55
  const mx = ((x + 30) / 60) * SIZE
  const mz = ((z - 15) / (-70)) * SIZE
  return { mx, mz }
}

export default function MinimapRenderer() {
  const { camera } = useThree()

  useFrame(() => {
    const canvas = document.getElementById('minimap-canvas')
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, SIZE, SIZE)

    // Background
    ctx.fillStyle = 'rgba(5,5,15,0.95)'
    ctx.fillRect(0, 0, SIZE, SIZE)

    // Road
    const roadX = ((0 + 30) / 60) * SIZE
    ctx.fillStyle = '#1a1a2e'
    ctx.fillRect(roadX - 5, 0, 10, SIZE)

    // Road center line
    ctx.fillStyle = '#4f6ef7'
    ctx.globalAlpha = 0.8
    ctx.fillRect(roadX - 0.5, 0, 1, SIZE)
    ctx.globalAlpha = 1

    // Plaza circle
    const plaza = toMap(0, 0)
    ctx.fillStyle = '#1a1a3e'
    ctx.beginPath()
    ctx.arc(plaza.mx, plaza.mz, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#4f6ef7'
    ctx.lineWidth = 1.5
    ctx.stroke()

    // Buildings
    BUILDINGS.forEach(({ x, z, color, name }) => {
      const { mx, mz } = toMap(x, z)

      // Glow
      ctx.shadowColor = color
      ctx.shadowBlur = 8
      ctx.fillStyle = color
      ctx.fillRect(mx - 5, mz - 5, 10, 10)
      ctx.shadowBlur = 0

      // Label
      ctx.fillStyle = 'rgba(255,255,255,0.8)'
      ctx.font = 'bold 6px monospace'
      ctx.fillText(name, mx + 7, mz + 3)
    })

    // NPC dot
    const npc = toMap(0, 8)
    ctx.fillStyle = '#f5a623'
    ctx.beginPath()
    ctx.arc(npc.mx, npc.mz, 3, 0, Math.PI * 2)
    ctx.fill()

    // Player dot + direction
    const { mx, mz } = toMap(camera.position.x, camera.position.z)
    const dir = new THREE.Vector3(0, 0, -1)
    dir.applyQuaternion(camera.quaternion)

    // Direction line
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(mx, mz)
    ctx.lineTo(mx + dir.x * 12, mz + dir.z * 12)
    ctx.stroke()

    // Player circle
    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = '#fff'
    ctx.shadowBlur = 6
    ctx.beginPath()
    ctx.arc(mx, mz, 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  })

  return null
}