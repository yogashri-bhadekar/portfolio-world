import useStore from '../store'

export default function ProjectPanel() {
  const activeProject = useStore((s) => s.activeProject)
  const setActiveProject = useStore((s) => s.setActiveProject)

  if (!activeProject) return null

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0,
      width: '100vw', height: '100vh',
      background: 'rgba(0,0,0,0.6)',
      zIndex: 200,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        background: '#111',
        border: `2px solid ${activeProject.color}`,
        borderRadius: '16px',
        padding: '2.5rem',
        color: 'white',
        width: '420px',
        fontFamily: 'monospace',
      }}>
        <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: activeProject.color, marginBottom: '0.75rem' }}>
          {activeProject.name}
        </div>
        <div style={{ fontSize: '0.88rem', color: '#ccc', lineHeight: 1.75, marginBottom: '1.5rem' }}>
          {activeProject.description}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
          {activeProject.techStack?.map((t) => (
            <span key={t} style={{
              fontSize: '0.7rem',
              padding: '0.2rem 0.6rem',
              borderRadius: '4px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
            }}>{t}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {activeProject.url && (
            <a href={activeProject.url} target="_blank" rel="noreferrer" style={{
              padding: '0.6rem 1.4rem',
              background: activeProject.color,
              borderRadius: '8px',
              color: 'white',
              fontSize: '0.82rem',
              textDecoration: 'none',
            }}>View Live →</a>
          )}
          <button onClick={() => setActiveProject(null)} style={{
            padding: '0.6rem 1.4rem',
            background: 'transparent',
            border: '1px solid #444',
            borderRadius: '8px',
            color: '#aaa',
            fontSize: '0.82rem',
            cursor: 'pointer',
          }}>Close</button>
        </div>
      </div>
    </div>
  )
}