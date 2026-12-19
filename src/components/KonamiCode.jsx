import { useEffect, useState } from 'react'

const KONAMI = [
  'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
  'KeyB','KeyA'
]

export default function KonamiCode() {
  const [progress, setProgress] = useState([])
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      setProgress((prev) => {
        const next = [...prev, e.code]
        if (next.length > KONAMI.length) next.shift()
        if (JSON.stringify(next) === JSON.stringify(KONAMI)) {
          setActivated(true)
          setTimeout(() => setActivated(false), 5000)
          return []
        }
        return next
      })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!activated) return null

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 500,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
      background: 'rgba(0,0,0,0.7)',
    }}>
      <div style={{
        textAlign: 'center',
        animation: 'konamiPop 0.4s ease',
      }}>
        {/* Retro 8-bit style name */}
        <div style={{
          fontFamily: '"Courier New", monospace',
          fontSize: 'clamp(2rem, 8vw, 5rem)',
          fontWeight: 'bold',
          color: '#f5c842',
          textShadow: `
            4px 4px 0 #e11d48,
            8px 8px 0 #7c3aed,
            -2px -2px 0 #2563eb
          `,
          letterSpacing: '0.1em',
          animation: 'konamiFly 5s linear',
          marginBottom: '1rem',
        }}>
          YOGASHRI
        </div>
        <div style={{
          fontFamily: 'monospace',
          fontSize: '0.9rem',
          color: '#f5c842',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          marginBottom: '0.5rem',
        }}>
          ↑ ↑ ↓ ↓ ← → ← → B A
        </div>
        <div style={{
          fontFamily: 'monospace',
          fontSize: '0.75rem',
          color: '#555',
          letterSpacing: '0.15em',
        }}>
          You found the Konami code! 🎮
        </div>

        {/* Pixel art squares */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          justifyContent: 'center',
          marginTop: '1.5rem',
        }}>
          {['#7c3aed','#2563eb','#059669','#d97706','#e11d48'].map((c, i) => (
            <div key={i} style={{
              width: '16px',
              height: '16px',
              background: c,
              animation: `pixelBounce 0.5s ease ${i * 0.1}s infinite alternate`,
            }} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes konamiPop {
          from { transform: scale(0) rotate(-10deg); opacity: 0; }
          to { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes konamiFly {
          0% { transform: translateX(-100vw); }
          20% { transform: translateX(0); }
          80% { transform: translateX(0); }
          100% { transform: translateX(100vw); }
        }
        @keyframes pixelBounce {
          from { transform: translateY(0); }
          to { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  )
}