import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import Ground from './components/Ground'
import Player from './components/Player'
import Building from './components/Building'
import Environment from './components/Environment'
import DayNightCycle from './components/DayNightCycle'
import HUD from './components/HUD'
import ProjectPanel from './components/ProjectPanel'
import NPC from './components/NPC'
import LoadScreen from './components/LoadScreen'
import ComingSoon from './components/ComingSoon'
import Stars from './components/Stars'
import Minimap from './components/Minimap'
import MinimapRenderer from './components/MinimapRenderer'
import KonamiCode from './components/KonamiCode'
import ScreenshotButton, { ScreenshotCapture } from './components/ScreenshotButton'
import EasterEggs, { EasterEggsCanvas } from './components/EasterEggs'
import LandingPage from './components/LandingPage'

const projects = [
  { name: 'LexAI', description: 'AI legal & tax research · RAG pipeline · LLaMA 3', techStack: ['Python', 'FastAPI', 'LangChain', 'LLaMA 3', 'FAISS', 'Groq API'], color: '#7c3aed', position: [-10, 0, -18], url: 'https://ai-legal-assistant-gdeg.onrender.com' },
  { name: 'HireHub', description: 'Full-stack job portal · dual roles · analytics dashboard', techStack: ['Flask', 'SQLite', 'Chart.js', 'JavaScript'], color: '#2563eb', position: [10, 0, -18], url: 'https://hirehub-2b1f.onrender.com' },
  { name: 'CS Tutor AI', description: 'Adaptive learning · 30+ Canvas visualizations · XP system', techStack: ['FastAPI', 'Groq API', 'HTML5 Canvas', 'Vanilla JS'], color: '#059669', position: [-10, 0, -30], url: 'https://cs-tutor-ai.onrender.com' },
  { name: 'SnapURL', description: 'URL shortener · 6-char codes · click tracking', techStack: ['Flask', 'SQLite', 'JavaScript'], color: '#d97706', position: [10, 0, -30], url: 'https://url-shortener-uf4f.onrender.com' },
  { name: 'FraudShield', description: 'Real-time fraud detection · 99.95% ROC-AUC · 6.3M transactions', techStack: ['Python', 'Flask', 'XGBoost', 'Scikit-learn', 'Pandas', 'Chart.js'], color: '#e11d48', position: [0, 0, -42], url: 'https://fraud-detection-2vhe.onrender.com' },
  { name: 'Campus Super App', description: 'College OS · Digital ID · QR Attendance · Lost & Found · AI Study Assistant', techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Claude API', 'Google Maps'], color: '#0891b2', position: [-12, 0, -54], url: 'https://campusos-5atv.onrender.com' },
  { name: 'AI Career Coach', description: 'End-to-end career prep · Skill gap analysis · Mock interviews · Resume scoring', techStack: ['React', 'FastAPI', 'Claude API', 'PyPDF2', 'Chart.js', 'SQLite'], color: '#8b5cf6', position: [12, 0, -54], url: '' },
  { name: 'Resume Roaster', description: 'Brutal AI resume feedback · ATS scoring · Viral roast cards · Rewrite engine', techStack: ['React', 'FastAPI', 'Claude API', 'PyPDF2', 'html2canvas', 'SQLite'], color: '#f59e0b', position: [0, 0, -66], url: '' },
]

export default function App() {
  const [stage, setStage] = useState('landing')
  const screenshotRef = { current: null }

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }} tabIndex={0}>
      {stage === 'landing' && <LandingPage onEnter={() => setStage('loading')} />}
      {stage === 'loading' && <LoadScreen onComplete={() => setStage('world')} />}

      {stage === 'world' && (
        <>
          <HUD />
          <ProjectPanel />
          <Minimap />
          <KonamiCode />
          <ScreenshotButton triggerRef={screenshotRef} />
          {/* EasterEggs UI panels rendered OUTSIDE Canvas */}
          <EasterEggs />
        </>
      )}

      {stage === 'world' && (
        <Canvas shadows camera={{ position: [0, 2, 12], fov: 60, rotation: [0, Math.PI, 0] }}>
          <DayNightCycle />
          <Ground />
          <Stars />
          <Player />
          <Environment />
          <NPC />
          <MinimapRenderer />
          {/* Only 3D parts of easter eggs inside Canvas */}
          <EasterEggsCanvas />
          <ScreenshotCapture triggerRef={screenshotRef} />
          {projects.map((p) => (
            <Building key={p.name} {...p} />
          ))}
          <ComingSoon position={[0, 0, -78]} />
          <EffectComposer>
            <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} />
          </EffectComposer>
        </Canvas>
      )}
    </div>
  )
}