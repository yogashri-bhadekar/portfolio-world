import { useRef, useState } from 'react'
import { useThree } from '@react-three/fiber'

export function ScreenshotCapture({ triggerRef }) {
  const { gl } = useThree()

  triggerRef.current = () => {
    gl.render(gl.scene, gl.camera)
    const canvas = gl.domElement
    const link = document.createElement('a')
    link.download = 'yogashri-portfolio-world.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return null
}

export default function ScreenshotButton({ triggerRef }) {
  const [flash, setFlash] = useState(false)

  const handleClick = () => {
    setFlash(true)
    setTimeout(() => setFlash(false), 300)
    if (triggerRef.current) triggerRef.current()
  }

  return (
    <>
      {/* Flash effect */}
      {flash && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'white',
          zIndex: 999,
          opacity: 0.6,
          pointerEvents: 'none',
          animation: 'flashOut 0.3s ease forwards',
        }} />
      )}

      <button
        onClick={handleClick}
        style={{
          position: 'fixed',
bottom: '1.5rem',
left: '1.5rem',
          zIndex: 50,
          background: 'rgba(0,0,0,0.85)',
          border: '1px solid #4f6ef7',
          borderRadius: '10px',
          color: 'white',
          padding: '0.6rem 1rem',
          fontFamily: 'monospace',
          fontSize: '0.75rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          letterSpacing: '0.05em',
          transition: 'all 0.2s',
          boxShadow: '0 0 15px rgba(79,110,247,0.2)',
        }}
        onMouseEnter={(e) => e.target.style.borderColor = '#a78bfa'}
        onMouseLeave={(e) => e.target.style.borderColor = '#4f6ef7'}
      >
        📸 Screenshot
      </button>

      <style>{`
        @keyframes flashOut {
          from { opacity: 0.6; }
          to { opacity: 0; }
        }
      `}</style>
    </>
  )
}