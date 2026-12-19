import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
}

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
}

function GoldCursor() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 20 })
  const sy = useSpring(y, { stiffness: 200, damping: 20 })

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <motion.div style={{
      position: 'fixed', top: 0, left: 0,
      zIndex: 9999, pointerEvents: 'none',
      x: sx, y: sy,
    }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 2L20 12L12 13.5L8 22L4 2Z"
          fill="#d4a017"
          stroke="#f5c842"
          strokeWidth="1"
        />
      </svg>
    </motion.div>
  )
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress((window.scrollY / total) * 100)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      height: '2px', zIndex: 1000, background: '#111',
    }}>
      <motion.div style={{
        height: '100%',
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #d4a017, #f5c842)',
        boxShadow: '0 0 10px #d4a017',
      }} />
    </div>
  )
}

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const num = parseFloat(target)
        const isDecimal = target.includes('.')
        const duration = 1500
        const steps = 60
        const increment = num / steps
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= num) {
            current = num
            clearInterval(timer)
          }
          setCount(isDecimal ? current.toFixed(2) : Math.floor(current))
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

function HeroSection({ onEnter }) {
  const [typed, setTyped] = useState('')
  const titles = ['AI Engineer', 'Full-Stack Developer', 'ML Systems Builder', 'Problem Solver']
  const [titleIndex, setTitleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = titles[titleIndex]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(current.slice(0, charIndex + 1))
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1500)
        } else {
          setCharIndex(c => c + 1)
        }
      } else {
        setTyped(current.slice(0, charIndex - 1))
        if (charIndex - 1 === 0) {
          setDeleting(false)
          setTitleIndex(i => (i + 1) % titles.length)
          setCharIndex(0)
        } else {
          setCharIndex(c => c - 1)
        }
      }
    }, deleting ? 50 : 100)
    return () => clearTimeout(timeout)
  }, [charIndex, deleting, titleIndex])

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(212,160,23,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212,160,23,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      <div style={{
        position: 'absolute', top: '20%', left: '50%',
        transform: 'translateX(-50%)',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <motion.div
        initial="hidden" animate="visible" variants={stagger}
        style={{ textAlign: 'center', zIndex: 1, maxWidth: '900px' }}
      >
        <motion.div variants={fadeUp} style={{
          fontSize: '0.75rem', letterSpacing: '0.4em',
          color: '#d4a017', textTransform: 'uppercase',
          marginBottom: '1.5rem', fontFamily: 'monospace',
        }}>
          BSc Computer Science · KC College Mumbai · 2026
        </motion.div>

        <motion.h1 variants={fadeUp} style={{
          fontSize: 'clamp(3rem, 10vw, 8rem)', fontWeight: '800',
          color: '#fff', lineHeight: 1, marginBottom: '0.5rem',
          fontFamily: 'Georgia, serif', letterSpacing: '-0.02em',
        }}>
          Yogashri
        </motion.h1>

        <motion.h1 variants={fadeUp} style={{
          fontSize: 'clamp(3rem, 10vw, 8rem)', fontWeight: '800',
          background: 'linear-gradient(135deg, #d4a017, #f5c842, #d4a017)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          lineHeight: 1, marginBottom: '2rem',
          fontFamily: 'Georgia, serif', letterSpacing: '-0.02em',
        }}>
          Bhadekar
        </motion.h1>

        <motion.div variants={fadeUp} style={{
          fontSize: 'clamp(1rem, 3vw, 1.5rem)', color: '#888',
          marginBottom: '3rem', fontFamily: 'monospace', height: '2rem',
        }}>
          <span style={{ color: '#d4a017' }}>&gt;</span> {typed}
          <span style={{
            display: 'inline-block', width: '2px', height: '1.2em',
            background: '#d4a017', marginLeft: '2px',
            verticalAlign: 'middle', animation: 'blink 1s infinite',
          }} />
        </motion.div>

        <motion.div variants={fadeUp} style={{
          display: 'flex', gap: '3rem', justifyContent: 'center',
          marginBottom: '4rem', flexWrap: 'wrap',
        }}>
          {[
            { num: '8', label: 'Projects Built' },
            { num: '8.58', label: 'CGPA' },
            { num: '12', label: 'Years Judo' },
            { num: '3', label: 'Years Coding', suffix: '+' },
          ].map(({ num, label, suffix }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                fontWeight: '700', color: '#d4a017',
                fontFamily: 'Georgia, serif',
              }}>
                <Counter target={num} suffix={suffix} />
              </div>
              <div style={{
                fontSize: '0.65rem', color: '#555',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                marginTop: '0.25rem',
              }}>{label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} style={{
          display: 'flex', gap: '1rem',
          justifyContent: 'center', flexWrap: 'wrap',
          position: 'relative', zIndex: 10,
        }}>
          <button data-hover onClick={onEnter} style={{
            padding: '1rem 2.5rem',
            background: 'linear-gradient(135deg, #d4a017, #f5c842)',
            border: 'none', borderRadius: '50px', color: '#000',
            fontSize: '0.9rem', fontWeight: '700', fontFamily: 'monospace',
            cursor: 'none', letterSpacing: '0.1em', textTransform: 'uppercase',
            boxShadow: '0 0 30px rgba(212,160,23,0.4)', transition: 'all 0.3s',
          }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          >
            🌍 Enter Portfolio World
          </button>
          <a data-hover href="#projects" style={{
            padding: '1rem 2.5rem', background: 'transparent',
            border: '1px solid #d4a017', borderRadius: '50px',
            color: '#d4a017', fontSize: '0.9rem', fontWeight: '700',
            fontFamily: 'monospace', cursor: 'none',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'all 0.3s',
          }}
            onMouseEnter={e => { e.target.style.background = 'rgba(212,160,23,0.1)' }}
            onMouseLeave={e => { e.target.style.background = 'transparent' }}
          >
            View Projects ↓
          </a>
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }
      `}</style>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem',
    }}>
      <motion.div
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.3 }} variants={stagger}
        style={{
          maxWidth: '900px', width: '100%',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '4rem', alignItems: 'center',
        }}
      >
        <motion.div variants={fadeUp}>
          <div style={{
            fontSize: '0.7rem', letterSpacing: '0.3em', color: '#d4a017',
            textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'monospace',
          }}>About Me</div>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: '700',
            color: '#fff', lineHeight: 1.2, marginBottom: '1.5rem',
            fontFamily: 'Georgia, serif',
          }}>
            Building things<br />
            <span style={{ color: '#d4a017' }}>that matter.</span>
          </h2>
          <p style={{
            color: '#666', lineHeight: 1.8, fontSize: '0.9rem',
            marginBottom: '1.5rem', fontFamily: 'monospace',
          }}>
            I'm a final year BSc Computer Science student at KC College, Mumbai. I build AI-powered applications, full-stack web apps, and machine learning systems that solve real problems.
          </p>
          <p style={{ color: '#666', lineHeight: 1.8, fontSize: '0.9rem', fontFamily: 'monospace' }}>
            Outside of code, I hold a black belt in Judo — discipline and persistence carry over into everything I build.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { icon: '🎓', label: 'Education', value: 'KC College Mumbai · CGPA 8.58' },
            { icon: '🥋', label: 'Black Belt', value: 'Judo · 12 years of discipline' },
            { icon: '🤖', label: 'AI Focus', value: 'LLM Integration · RAG · ML Systems' },
            { icon: '⚡', label: 'Dev Stack', value: 'React · Flask · FastAPI · Python' },
            { icon: '📍', label: 'Location', value: 'Mumbai, Maharashtra, India' },
          ].map(({ icon, label, value }) => (
            <motion.div
              key={label}
              data-hover
              whileHover={{ x: 8 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '1rem 1.25rem',
                background: 'rgba(212,160,23,0.04)',
                border: '1px solid rgba(212,160,23,0.1)',
                borderRadius: '12px', cursor: 'default',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(212,160,23,0.4)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(212,160,23,0.1)'}
            >
              <div style={{ fontSize: '1.5rem' }}>{icon}</div>
              <div>
                <div style={{ fontSize: '0.6rem', color: '#d4a017', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'monospace' }}>{label}</div>
                <div style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '0.2rem', fontFamily: 'monospace' }}>{value}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

function SkillsSection() {
  const skills = [
    { name: 'Python', level: 90 },
    { name: 'Flask / FastAPI', level: 85 },
    { name: 'Machine Learning', level: 80 },
    { name: 'LangChain / RAG', level: 78 },
    { name: 'JavaScript', level: 75 },
    { name: 'React', level: 72 },
    { name: 'SQL / SQLite', level: 80 },
    { name: 'Three.js / R3F', level: 65 },
  ]

  return (
    <section id="skills" style={{
      minHeight: '80vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem',
    }}>
      <motion.div
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.2 }} variants={stagger}
        style={{ maxWidth: '900px', width: '100%' }}
      >
        <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.3em', color: '#d4a017', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'monospace' }}>
            Technical Skills
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '700', color: '#fff', fontFamily: 'Georgia, serif' }}>
            What I work with
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {skills.map(({ name, level }) => (
            <motion.div key={name} variants={fadeUp}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#ccc', fontFamily: 'monospace' }}>{name}</span>
                <span style={{ fontSize: '0.75rem', color: '#d4a017', fontFamily: 'monospace' }}>{level}%</span>
              </div>
              <div style={{ height: '3px', background: '#111', borderRadius: '2px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #d4a017, #f5c842)',
                    borderRadius: '2px',
                    boxShadow: '0 0 8px #d4a017',
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function ProjectCard({ name, desc, stack, color, icon, url }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      data-hover
      onClick={() => setFlipped(f => !f)}
      style={{ perspective: '1000px', cursor: 'pointer', height: '220px' }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: '100%', height: '100%',
          transformStyle: 'preserve-3d',
          position: 'relative',
        }}
      >
        {/* Front */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden',
          padding: '1.75rem',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '16px',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between',
          transition: 'border-color 0.3s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = color + '66'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
        >
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{icon}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#fff', marginBottom: '0.5rem', fontFamily: 'Georgia, serif' }}>{name}</div>
            <div style={{ fontSize: '0.75rem', color: '#555', lineHeight: 1.6, fontFamily: 'monospace' }}>{desc}</div>
          </div>
          <div style={{ fontSize: '0.6rem', color: '#333', fontFamily: 'monospace' }}>Click to see tech stack →</div>
        </div>

        {/* Back */}
        <div style={{
          position: 'absolute', inset: 0,
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          padding: '1.75rem',
          background: color + '11',
          border: `1px solid ${color}44`,
          borderRadius: '16px',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: '0.65rem', color, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'monospace' }}>
              Tech Stack
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
              {stack.map(t => (
                <span key={t} style={{
                  fontSize: '0.68rem', padding: '0.3rem 0.6rem',
                  borderRadius: '4px', background: color + '22',
                  color, fontFamily: 'monospace',
                  border: `1px solid ${color}44`,
                }}>{t}</span>
              ))}
            </div>
          </div>
          {url ? (
            <a href={url} target="_blank" rel="noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                display: 'inline-block', fontSize: '0.75rem',
                color, fontFamily: 'monospace', textDecoration: 'none',
                padding: '0.4rem 0.8rem', border: `1px solid ${color}44`,
                borderRadius: '6px', transition: 'all 0.2s', width: 'fit-content',
              }}
              onMouseEnter={e => e.currentTarget.style.background = color + '22'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              View Live ↗
            </a>
          ) : (
            <div style={{ fontSize: '0.65rem', color: '#333', fontFamily: 'monospace' }}>Coming soon...</div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

function ProjectsSection() {
  const projects = [
    { name: 'LexAI', desc: 'AI legal & tax research platform with RAG pipeline.', stack: ['Python', 'LLaMA 3', 'FAISS', 'FastAPI', 'LangChain'], color: '#7c3aed', icon: '⚖️', url: 'https://ai-legal-assistant-gdeg.onrender.com' },
    { name: 'FraudShield', desc: 'Real-time fraud detection · 99.95% ROC-AUC on 6.3M transactions.', stack: ['Python', 'XGBoost', 'Flask', 'Scikit-learn', 'Chart.js'], color: '#e11d48', icon: '🛡️', url: 'https://fraud-detection-2vhe.onrender.com' },
    { name: 'HireHub', desc: 'Full-stack job portal with dual roles and analytics dashboard.', stack: ['Flask', 'SQLite', 'Chart.js', 'JavaScript'], color: '#2563eb', icon: '💼', url: 'https://hirehub-2b1f.onrender.com' },
    { name: 'CS Tutor AI', desc: 'Adaptive learning with 30+ algorithm visualizations.', stack: ['FastAPI', 'Groq API', 'Canvas', 'JavaScript'], color: '#059669', icon: '🎓', url: 'https://cs-tutor-ai.onrender.com' },
    { name: 'SnapURL', desc: 'URL shortener with 6-char codes and click tracking.', stack: ['Flask', 'SQLite', 'JavaScript'], color: '#d97706', icon: '🔗', url: 'https://url-shortener-uf4f.onrender.com' },
    { name: 'Campus Super App', desc: 'College OS — digital ID, QR attendance, lost & found, AI study assistant.', stack: ['React', 'Node.js', 'MongoDB', 'Claude API'], color: '#0891b2', icon: '🏫', url: 'https://campusos-5atv.onrender.com' },
    { name: 'AI Career Coach', desc: 'End-to-end career prep with skill gap analysis and mock interviews.', stack: ['React', 'FastAPI', 'Claude API', 'Chart.js'], color: '#8b5cf6', icon: '🚀', url: '' },
    { name: 'Resume Roaster', desc: 'Brutal AI resume feedback with ATS scoring and viral roast cards.', stack: ['React', 'FastAPI', 'Claude API', 'html2canvas'], color: '#f59e0b', icon: '🔥', url: '' },
  ]

  return (
    <section id="projects" style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem',
    }}>
      <motion.div
        initial="hidden" whileInView="visible"
        viewport={{ once: true, amount: 0.1 }} variants={stagger}
        style={{ maxWidth: '1000px', width: '100%' }}
      >
        <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '0.7rem', letterSpacing: '0.3em', color: '#d4a017', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'monospace' }}>
            Portfolio
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '700', color: '#fff', fontFamily: 'Georgia, serif' }}>
            Projects I've built
          </h2>
          <p style={{ fontSize: '0.75rem', color: '#444', fontFamily: 'monospace', marginTop: '0.75rem' }}>
            Click any card to see the tech stack
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {projects.map((p) => (
            <motion.div key={p.name} variants={fadeUp}>
              <ProjectCard {...p} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function ContactSection() {
  return (
    <section style={{
      minHeight: '60vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      padding: '4rem 2rem',
      borderTop: '1px solid rgba(212,160,23,0.1)',
    }}>
      <motion.div
        initial="hidden" whileInView="visible"
        viewport={{ once: true }} variants={stagger}
        style={{ textAlign: 'center', maxWidth: '600px' }}
      >
        <motion.div variants={fadeUp} style={{ fontSize: '0.7rem', letterSpacing: '0.3em', color: '#d4a017', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'monospace' }}>
          Get In Touch
        </motion.div>
        <motion.h2 variants={fadeUp} style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '700', color: '#fff', marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>
          Let's work together
        </motion.h2>
        <motion.p variants={fadeUp} style={{ color: '#555', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
          Open to internships, collaborations, and full-time opportunities. I build fast and ship faster.
        </motion.p>
        <motion.div variants={fadeUp} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { label: 'GitHub', href: 'https://github.com/', icon: '🐙' },
            { label: 'LinkedIn', href: 'https://linkedin.com/', icon: '💼' },
            { label: 'Email', href: 'mailto:yogashri@email.com', icon: '✉️' },
          ].map(({ label, href, icon }) => (
            <a key={label} data-hover href={href} target="_blank" rel="noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.75rem 1.5rem', background: 'transparent',
              border: '1px solid rgba(212,160,23,0.3)', borderRadius: '50px',
              color: '#d4a017', fontSize: '0.8rem', fontFamily: 'monospace',
              textDecoration: 'none', transition: 'all 0.3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,160,23,0.1)'; e.currentTarget.style.borderColor = '#d4a017' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(212,160,23,0.3)' }}
            >
              {icon} {label}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default function LandingPage({ onEnter }) {
  return (
    <div style={{ background: '#000', minHeight: '100vh', color: '#fff', overflowX: 'hidden', cursor: 'none' }}>
      <GoldCursor />
      <ScrollProgress />

      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1.5rem 3rem', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        borderBottom: '1px solid rgba(212,160,23,0.08)',
        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)',
      }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', color: '#d4a017', fontWeight: '700' }}>YB</div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {['About', 'Skills', 'Projects'].map(item => (
            <a key={item} data-hover href={`#${item.toLowerCase()}`} style={{
              color: '#555', fontSize: '0.75rem', fontFamily: 'monospace',
              textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = '#d4a017'}
              onMouseLeave={e => e.target.style.color = '#555'}
            >{item}</a>
          ))}
          <button data-hover onClick={onEnter} style={{
            padding: '0.5rem 1.25rem', background: 'transparent',
            border: '1px solid #d4a017', borderRadius: '50px',
            color: '#d4a017', fontSize: '0.7rem', fontFamily: 'monospace',
            cursor: 'none', letterSpacing: '0.1em', textTransform: 'uppercase',
            transition: 'all 0.3s',
          }}
            onMouseEnter={e => { e.target.style.background = '#d4a017'; e.target.style.color = '#000' }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#d4a017' }}
          >
            Enter World
          </button>
        </div>
      </nav>

      <HeroSection onEnter={onEnter} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />

      <footer style={{
        textAlign: 'center', padding: '2rem',
        color: '#222', fontSize: '0.65rem',
        fontFamily: 'monospace', letterSpacing: '0.15em',
      }}>
        © 2026 Yogashri Bhadekar · Built with React Three Fiber
      </footer>
    </div>
  )
}