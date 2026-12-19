export default function HUD() {
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0,
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: 10,
      fontFamily: 'monospace',
    }}>

      {/* Crosshair */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        color: 'white',
        fontSize: '1.2rem',
        textShadow: '0 0 4px black',
      }}>+</div>

      {/* Controls hint — bottom left */}
      <div style={{
        position: 'absolute',
        bottom: '8rem',
left: '2rem',
        color: 'rgba(255,255,255,0.7)',
        fontSize: '0.75rem',
        lineHeight: '1.8',
        textShadow: '0 0 6px black',
      }}>
        <div>🖱️ Click to enter world</div>
        <div>WASD — Move</div>
        <div>Mouse — Look around</div>
        <div>ESC — Exit</div>
      </div>

      {/* Name tag — top left */}
      <div style={{
        position: 'absolute',
        top: '1.5rem', left: '2rem',
        color: 'white',
        fontSize: '0.85rem',
        textShadow: '0 0 6px black',
        letterSpacing: '0.05em',
      }}>
        🌍 <strong>Yogashri's Portfolio World</strong>
      </div>

      {/* Top right — hint */}
      <div style={{
        position: 'absolute',
        top: '1.5rem', right: '2rem',
        color: 'rgba(255,255,255,0.6)',
        fontSize: '0.75rem',
        textShadow: '0 0 6px black',
      }}>
        Walk near a building to explore
      </div>

    </div>
  )
}