import { useEffect, useRef, useState } from 'react'

export default function LoadScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('loading')
  const [text, setText] = useState('Initializing world...')
  const intervalRef = useRef()

  const loadingTexts = [
    'Initializing world...',
    'Placing buildings...',
    'Setting up NPCs...',
    'Calibrating lighting...',
    'Loading projects...',
    'Almost ready...',
  ]

  useEffect(() => {
    let p = 0
    intervalRef.current = setInterval(() => {
      p += Math.random() * 4 + 1
      if (p >= 100) p = 100
      const textIndex = Math.floor((p / 100) * loadingTexts.length)
      setText(loadingTexts[Math.min(textIndex, loadingTexts.length - 1)])
      setProgress(p)
      if (p >= 100) {
        clearInterval(intervalRef.current)
        setTimeout(() => setPhase('title'), 400)
        setTimeout(() => onComplete(), 3000)
      }
    }, 80)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#000',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'monospace',
    }}>

      {/* Grid background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(79,110,247,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(79,110,247,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />

      {phase === 'loading' && (
        <div style={{ textAlign: 'center', zIndex: 1, padding: '2rem' }}>

          <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🌍</div>

          <div style={{
            fontSize: 'clamp(1.2rem, 4vw, 2rem)',
            fontWeight: 'bold',
            color: '#fff',
            letterSpacing: '0.1em',
            marginBottom: '0.4rem',
          }}>
            YOGASHRI'S WORLD
          </div>

          <div style={{
            fontSize: '0.7rem',
            color: '#4f6ef7',
            letterSpacing: '0.25em',
            marginBottom: '3rem',
            textTransform: 'uppercase',
          }}>
            Interactive Portfolio Experience
          </div>

          {/* Progress bar */}
          <div style={{
            width: 'min(320px, 80vw)',
            height: '2px',
            background: '#111',
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '0.75rem',
            margin: '0 auto 0.75rem',
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #4f6ef7, #a78bfa)',
              transition: 'width 0.1s ease',
              boxShadow: '0 0 10px #4f6ef7',
            }} />
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: 'min(320px, 80vw)',
            margin: '0 auto 3rem',
          }}>
            <div style={{ color: '#555', fontSize: '0.68rem' }}>{text}</div>
            <div style={{ color: '#4f6ef7', fontSize: '0.68rem' }}>{Math.floor(progress)}%</div>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex',
            gap: '2.5rem',
            justifyContent: 'center',
            borderTop: '1px solid #111',
            paddingTop: '1.5rem',
          }}>
            {[['8+', 'Projects'], ['12', 'Yrs Judo'], ['8.58', 'CGPA']].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>{num}</div>
                <div style={{ fontSize: '0.58rem', color: '#444', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{label}</div>
              </div>
            ))}
          </div>
          <div key={label} style={{ textAlign: 'center', position: 'relative', cursor: 'default' }}
  onMouseEnter={e => e.currentTarget.querySelector('.breakdown').style.display = 'block'}
  onMouseLeave={e => e.currentTarget.querySelector('.breakdown').style.display = 'none'}
>
  <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#fff' }}>{num}</div>
  <div style={{ fontSize: '0.6rem', color: '#555', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '0.2rem' }}>{label}</div>
  {label === 'CGPA' && (
    <div className="breakdown" style={{
      display: 'none',
      position: 'absolute',
      bottom: '110%', left: '50%',
      transform: 'translateX(-50%)',
      background: '#111',
      border: '1px solid #4f6ef7',
      borderRadius: '8px',
      padding: '0.75rem',
      width: '140px',
      zIndex: 10,
      fontSize: '0.65rem',
      color: '#aaa',
      lineHeight: 2,
      textAlign: 'left',
      whiteSpace: 'nowrap',
    }}>
      <div style={{ color: '#4f6ef7', marginBottom: '0.3rem', fontWeight: 'bold' }}>Semester Breakdown</div>
      <div>Sem 1 → <span style={{ color: '#fff' }}>8.45</span></div>
      <div>Sem 2 → <span style={{ color: '#fff' }}>8.75</span></div>
      <div>Sem 3 → <span style={{ color: '#fff' }}>8.15</span></div>
      <div>Sem 4 → <span style={{ color: '#fff' }}>9.00 ⭐</span></div>
    </div>
  )}
</div>
        </div>
      )}

      {phase === 'title' && (
        <div style={{ textAlign: 'center', zIndex: 1, padding: '2rem', animation: 'fadeIn 0.6s ease' }}>
          <div style={{ fontSize: '0.7rem', color: '#4f6ef7', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Welcome to
          </div>
          <div style={{
            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
            fontWeight: 'bold',
            color: '#fff',
            lineHeight: 1.1,
            marginBottom: '1rem',
          }}>
            Yogashri<br />
            <span style={{ color: '#4f6ef7', fontStyle: 'italic' }}>Bhadekar</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: '#444', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Entering world...
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
      `}</style>
    </div>
  )
}