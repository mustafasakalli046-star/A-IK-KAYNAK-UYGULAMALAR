import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: CyberHub,
})

// ─── Data ──────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 1,
    name: 'NEON UI KIT',
    desc: 'Modular glassmorphism component system for cyberpunk-themed web apps.',
    version: 'v3.1.4',
    lang: 'TypeScript',
    type: 'UI Library',
    license: 'MIT',
    stars: '12.3k',
    downloads: '847k',
    rating: 4.9,
    color: '#00f5ff',
    accent: '#b44eff',
    tags: ['TypeScript', 'React'],
  },
  {
    id: 2,
    name: 'PHANTOM CLI',
    desc: 'Zero-dependency terminal toolkit with neon ASCII rendering and live process trees.',
    version: 'v1.8.0',
    lang: 'Rust',
    type: 'CLI Tool',
    license: 'Apache-2.0',
    stars: '8.7k',
    downloads: '412k',
    rating: 4.7,
    color: '#b44eff',
    accent: '#ff2d92',
    tags: ['Rust', 'CLI'],
  },
  {
    id: 3,
    name: 'VOID GRID',
    desc: 'High-performance 2D/3D data grid with WebGL acceleration and dark theme system.',
    version: 'v2.0.1',
    lang: 'JavaScript',
    type: 'Data Grid',
    license: 'MIT',
    stars: '5.1k',
    downloads: '193k',
    rating: 4.6,
    color: '#ff2d92',
    accent: '#00f5ff',
    tags: ['JavaScript', 'WebGL'],
  },
  {
    id: 4,
    name: 'SIGMA AUTH',
    desc: 'Passwordless, zero-trust authentication library with biometric support.',
    version: 'v4.2.0',
    lang: 'Go',
    type: 'Auth',
    license: 'GPL-3.0',
    stars: '19.4k',
    downloads: '2.1M',
    rating: 4.8,
    color: '#39ff14',
    accent: '#00f5ff',
    tags: ['Go', 'Security'],
  },
  {
    id: 5,
    name: 'VECTOR CACHE',
    desc: 'In-process semantic vector store optimized for RAG pipelines and embedding search.',
    version: 'v0.9.7',
    lang: 'Python',
    type: 'Database',
    license: 'MIT',
    stars: '3.2k',
    downloads: '89k',
    rating: 4.5,
    color: '#ffb400',
    accent: '#b44eff',
    tags: ['Python', 'AI/ML'],
  },
  {
    id: 6,
    name: 'EDGE PROXY',
    desc: 'Ultra-low latency reverse proxy with programmable middleware and a WebAssembly runtime.',
    version: 'v1.3.2',
    lang: 'Rust',
    type: 'Infrastructure',
    license: 'Apache-2.0',
    stars: '7.8k',
    downloads: '334k',
    rating: 4.8,
    color: '#b44eff',
    accent: '#39ff14',
    tags: ['Rust', 'WASM'],
  },
]

const RECENT_PROJECTS = [
  {
    id: 7,
    name: 'QUANTA CSS',
    desc: 'Atomic CSS engine with compile-time optimizations and cyberpunk tokens.',
    version: 'v0.3.1',
    lang: 'TypeScript',
    stars: '441',
    downloads: '12k',
    rating: 4.3,
    color: '#00f5ff',
    accent: '#b44eff',
    tags: ['CSS', 'TypeScript'],
  },
  {
    id: 8,
    name: 'DARKNET SDK',
    desc: 'Privacy-first networking SDK for building onion-routed peer-to-peer apps.',
    version: 'v0.1.4',
    lang: 'Go',
    stars: '218',
    downloads: '5.4k',
    rating: 4.1,
    color: '#b44eff',
    accent: '#ff2d92',
    tags: ['Go', 'P2P'],
  },
  {
    id: 9,
    name: 'RELIC DB',
    desc: 'Immutable event-sourced database with time-travel queries and CRDT support.',
    version: 'v0.2.0',
    lang: 'Rust',
    stars: '673',
    downloads: '28k',
    rating: 4.4,
    color: '#ff2d92',
    accent: '#ffb400',
    tags: ['Rust', 'Database'],
  },
  {
    id: 10,
    name: 'SYNAPSE FLOW',
    desc: 'Visual reactive dataflow programming environment for building AI pipelines.',
    version: 'v0.4.2',
    lang: 'TypeScript',
    stars: '892',
    downloads: '41k',
    rating: 4.6,
    color: '#ffb400',
    accent: '#00f5ff',
    tags: ['TypeScript', 'AI/ML'],
  },
]

const CHANGELOG = [
  { version: 'v2.5.0', date: '2026-05-01', text: 'Added WebGL renderer, parallelized build pipeline, reduced bundle 37%', color: '#00f5ff' },
  { version: 'v2.4.3', date: '2026-04-14', text: 'Critical security patch for token refresh race condition', color: '#ff2d92' },
  { version: 'v2.4.0', date: '2026-03-28', text: 'Introduced plugin system, new theming API, dark mode tokens', color: '#b44eff' },
  { version: 'v2.3.1', date: '2026-03-05', text: 'Performance: 40ms→11ms avg render, memoized virtual DOM diffing', color: '#39ff14' },
]

// ─── Helpers ────────────────────────────────────────────────────────────────

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  return (
    <span className="stars">
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(5 - full - (half ? 1 : 0))}
      <span style={{ color: 'var(--text-muted)', marginLeft: 4, fontSize: '0.65rem' }}>{rating}</span>
    </span>
  )
}

function TagLabel({ label }: { label: string }) {
  const colorMap: Record<string, string> = {
    TypeScript: 'tag-cyan', Rust: 'tag-purple', Go: 'tag-green',
    JavaScript: 'tag-pink', Python: 'tag-cyan', CSS: 'tag-cyan',
    WebGL: 'tag-purple', WASM: 'tag-purple', 'AI/ML': 'tag-pink',
    Security: 'tag-green', CLI: 'tag-purple', P2P: 'tag-purple',
    Database: 'tag-pink', React: 'tag-cyan', Infrastructure: 'tag-green',
    'UI Library': 'tag-cyan', 'Data Grid': 'tag-pink', Auth: 'tag-green',
  }
  return <span className={`tag ${colorMap[label] ?? 'tag-cyan'}`}>{label}</span>
}

function ProjectThumb({ color, accent, name }: { color: string; accent: string; name: string }) {
  return (
    <div
      className="project-thumb"
      style={{
        background: `linear-gradient(135deg, rgba(${hexToRgb(color)},0.12) 0%, rgba(${hexToRgb(accent)},0.08) 100%)`,
      }}
    >
      <div className="project-thumb-inner">
        <div style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <polygon points="18,4 32,12 32,24 18,32 4,24 4,12" stroke={color} strokeWidth="1.5" fill={`rgba(${hexToRgb(color)},0.1)`} />
            <circle cx="18" cy="18" r="6" stroke={accent} strokeWidth="1.5" fill={`rgba(${hexToRgb(accent)},0.2)`} />
            <line x1="18" y1="4" x2="18" y2="12" stroke={color} strokeWidth="1" />
            <line x1="18" y1="24" x2="18" y2="32" stroke={color} strokeWidth="1" />
            <line x1="4" y1="12" x2="12" y2="16" stroke={accent} strokeWidth="1" />
            <line x1="24" y1="20" x2="32" y2="24" stroke={accent} strokeWidth="1" />
          </svg>
          <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.6rem', color, letterSpacing: '0.1em' }}>{name}</span>
        </div>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 70%, rgba(${hexToRgb(color)},0.15) 0%, transparent 60%)` }} />
      </div>
    </div>
  )
}

function hexToRgb(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r},${g},${b}`
}

function DownloadIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v13M6 9l6 6 6-6M2 20h20" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.09.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  )
}

// ─── Particle System ────────────────────────────────────────────────────────

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf: number
    const particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number; color: string; life: number; maxLife: number }> = []
    const colors = ['rgba(0,245,255,', 'rgba(180,78,255,', 'rgba(255,45,146,', 'rgba(57,255,20,']

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3 - 0.1,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: Math.random() * 300,
        maxLife: 200 + Math.random() * 200,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0,245,255,${(1 - dist / 120) * 0.06})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      particles.forEach(p => {
        p.life += 1
        if (p.life > p.maxLife) {
          p.x = Math.random() * canvas.width
          p.y = canvas.height + 10
          p.life = 0
          p.maxLife = 200 + Math.random() * 200
        }
        p.x += p.vx
        p.y += p.vy

        const alpha = p.alpha * Math.sin((p.life / p.maxLife) * Math.PI)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${alpha})`
        ctx.fill()
      })

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} id="particle-canvas" />
}

// ─── Typing Terminal ────────────────────────────────────────────────────────

function TypingTerminal() {
  const lines = [
    { type: 'cmd', text: 'nexus --init --scan-projects' },
    { type: 'out', text: 'Initializing NEXUS HUB v2.5.0...' },
    { type: 'out', text: 'Connected to distributed registry.' },
    { type: 'out', text: 'Found 123 open-source projects.' },
    { type: 'out', text: 'Loaded 2,847 contributors across 38 languages.' },
    { type: 'cmd', text: 'nexus --status' },
    { type: 'out', text: 'System operational. All nodes online. [OK]' },
  ]

  const [displayedLines, setDisplayedLines] = useState<Array<{ type: string; text: string; done: boolean }>>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)

  useEffect(() => {
    if (currentLine >= lines.length) return

    if (currentChar === 0) {
      setDisplayedLines(prev => [...prev, { ...lines[currentLine], text: '', done: false }])
    }

    const delay = lines[currentLine].type === 'cmd' ? 55 : 25
    const timer = setTimeout(() => {
      const fullText = lines[currentLine].text
      if (currentChar < fullText.length) {
        setDisplayedLines(prev => {
          const updated = [...prev]
          updated[currentLine] = { ...updated[currentLine], text: fullText.slice(0, currentChar + 1) }
          return updated
        })
        setCurrentChar(c => c + 1)
      } else {
        setDisplayedLines(prev => {
          const updated = [...prev]
          updated[currentLine] = { ...updated[currentLine], done: true }
          return updated
        })
        setTimeout(() => {
          setCurrentLine(l => l + 1)
          setCurrentChar(0)
        }, lines[currentLine].type === 'cmd' ? 400 : 150)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [currentLine, currentChar])

  const isLast = currentLine < lines.length && displayedLines.length > 0

  return (
    <div className="terminal-box neon-border-animated" style={{ maxWidth: 600, margin: '2rem auto 0' }}>
      <div className="terminal-header">
        <div className="t-dot t-dot-r" />
        <div className="t-dot t-dot-y" />
        <div className="t-dot t-dot-g" />
        <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'var(--text-muted)', marginLeft: 8 }}>nexus-terminal — bash</span>
      </div>
      {displayedLines.map((line, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 2 }}>
          {line.type === 'cmd' ? (
            <>
              <span style={{ color: 'var(--purple)' }}>nexus</span>
              <span style={{ color: 'var(--cyan-dim)' }}>$</span>
              <span style={{ color: '#e8f4f8' }}> {line.text}</span>
            </>
          ) : (
            <>
              <span style={{ color: 'var(--green)', marginRight: 6 }}>›</span>
              <span className="output">{line.text}</span>
            </>
          )}
          {i === displayedLines.length - 1 && !line.done && isLast && (
            <span className="cursor" />
          )}
        </div>
      ))}
      {currentLine >= lines.length && <span className="cursor" />}
    </div>
  )
}

// ─── Project Card ───────────────────────────────────────────────────────────

function ProjectCard({ p, compact = false }: { p: typeof PROJECTS[0]; compact?: boolean }) {
  return (
    <div className="glass-card project-card">
      <ProjectThumb color={p.color} accent={p.accent} name={p.name} />
      <div className="project-card-body">
        <div className="project-meta">
          <TagLabel label={p.lang} />
          <span className="tag tag-cyan" style={{ marginLeft: 'auto' }}>{p.version}</span>
        </div>
        <div className="project-title" style={{ color: p.color, textShadow: `0 0 12px ${p.color}40` }}>{p.name}</div>
        <div className="project-desc">{p.desc}</div>
        <div className="project-stats">
          <span className="stat-item" style={{ color: 'var(--amber)' }}>
            <StarIcon /> {p.stars}
          </span>
          <span className="stat-item" style={{ color: 'var(--cyan-dim)' }}>
            <DownloadIcon /> {p.downloads}
          </span>
          {'license' in p && (
            <span className="stat-item">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              {(p as any).license}
            </span>
          )}
        </div>
        {!compact && <Stars rating={p.rating} />}
        <div className="card-actions" style={{ marginTop: '0.75rem' }}>
          <button className="btn-neon-cyan"><span><DownloadIcon /> APK</span></button>
          <button className="btn-ghost">ZIP</button>
          <button className="btn-neon-purple" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <GithubIcon size={11} /> GitHub
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Live Visitors ──────────────────────────────────────────────────────────

function LiveVisitors() {
  const [count, setCount] = useState(2847)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 5) - 2)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="live-badge">
      <span className="live-dot" />
      {count.toLocaleString()} online
    </div>
  )
}

// ─── Main Component ─────────────────────────────────────────────────────────

function CyberHub() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState<'EN' | 'TR'>('EN')
  const [searchVal, setSearchVal] = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const carouselRef = useRef<HTMLDivElement>(null)

  const toggleFilter = useCallback((f: string) => {
    setActiveFilters(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f])
  }, [])

  const langFilters = ['TypeScript', 'Rust', 'Go', 'Python', 'JavaScript']
  const typeFilters = ['UI Library', 'CLI Tool', 'Database', 'Auth', 'Infrastructure', 'Data Grid']

  const filteredProjects = PROJECTS.filter(p => {
    const q = searchVal.toLowerCase()
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.lang.toLowerCase().includes(q)
    const matchFilter = activeFilters.length === 0 || activeFilters.includes(p.lang) || activeFilters.includes((p as any).type)
    return matchSearch && matchFilter
  })

  return (
    <>
      <ParticleCanvas />
      <div className="grid-bg" />

      {/* ── Navbar ── */}
      <nav className="navbar">
        {/* Logo */}
        <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 10, marginRight: 8 }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" stroke="url(#lg)" strokeWidth="1.5" fill="rgba(0,245,255,0.05)" />
            <circle cx="14" cy="14" r="4" fill="url(#lg)" opacity="0.9" />
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="28" y2="28">
                <stop offset="0%" stopColor="#00f5ff" />
                <stop offset="100%" stopColor="#b44eff" />
              </linearGradient>
            </defs>
          </svg>
          <span
            className="font-display grad-text-cyan-purple"
            style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.12em', lineHeight: 1 }}
          >
            NEXUS<span style={{ opacity: 0.6 }}>HUB</span>
          </span>
        </div>

        {/* Desktop nav links */}
        <div
          className={`nav-links`}
          style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1 }}
        >
          {['Home', 'Projects', 'GitHub', 'Docs', 'About', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
          ))}
        </div>

        {/* Search */}
        <div className="search-bar">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            placeholder="Search projects..."
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
          />
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
          <div className="lang-switcher">
            {(['EN', 'TR'] as const).map(l => (
              <button key={l} className={`lang-btn ${lang === l ? 'active' : ''}`} onClick={() => setLang(l)}>{l}</button>
            ))}
          </div>
          <button className="btn-neon-cyan">
            <span>Login / Register</span>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(o => !o)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
            }
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="nav-links open">
          {['Home', 'Projects', 'GitHub', 'Docs', 'About', 'Contact'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link" onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
        </div>
      )}

      {/* ── Hero ── */}
      <section id="home" className="hero">
        <div className="hero-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
          <div className="neon-ring ring-1" />
          <div className="neon-ring ring-2" />
          <div className="neon-ring ring-3" />
        </div>

        <div className="hero-content">
          <div className="animate-fade-up" style={{ marginBottom: '1rem' }}>
            <LiveVisitors />
          </div>

          <h1
            className="font-display grad-text-cyan-purple animate-fade-up anim-d1"
            style={{
              fontSize: 'clamp(2rem, 6vw, 4.5rem)',
              fontWeight: 900,
              letterSpacing: '0.05em',
              lineHeight: 1.05,
              marginBottom: '0.5rem',
            }}
          >
            NEON UI KIT
          </h1>

          <div
            className="font-display animate-fade-up anim-d2"
            style={{
              fontSize: 'clamp(0.9rem, 2vw, 1.4rem)',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              letterSpacing: '0.18em',
              marginBottom: '1.5rem',
            }}
          >
            MODERN &amp; RESPONSIVE
          </div>

          <p
            className="animate-fade-up anim-d3"
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              maxWidth: 520,
              margin: '0 auto 2rem',
              lineHeight: 1.7,
            }}
          >
            The definitive open-source hub for futuristic developer tools.
            Discover, fork, and build the next generation of software.
          </p>

          <div className="animate-fade-up anim-d3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
            <button className="btn-neon-cyan" style={{ fontSize: '0.8rem', padding: '0.65rem 2rem' }}>
              <span>Explore Projects</span>
            </button>
            <button className="btn-neon-purple" style={{ fontSize: '0.8rem', padding: '0.65rem 2rem' }}>
              <GithubIcon /> Contribute
            </button>
          </div>

          <div className="animate-fade-up anim-d4">
            <TypingTerminal />
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <div style={{ position: 'relative', zIndex: 10, borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)' }}>
        <div className="stats-row" style={{ maxWidth: 1400, margin: '0 auto', padding: '1.5rem 2rem' }}>
          {[
            { num: '123', label: 'Projects', color: 'var(--cyan)' },
            { num: '2,847', label: 'Contributors', color: 'var(--purple)' },
            { num: '4.2M', label: 'Downloads', color: 'var(--pink)' },
            { num: '38', label: 'Languages', color: 'var(--green)' },
          ].map(s => (
            <div key={s.label} className="stat-card glass animate-fade-up">
              <div className="big-num" style={{ color: s.color, textShadow: `0 0 16px ${s.color}60` }}>{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Popular Projects ── */}
      <div id="projects" style={{ position: 'relative', zIndex: 10 }}>
        <div className="section">
          <div className="filter-layout">
            {/* Filter Sidebar */}
            <aside className="filter-sidebar glass">
              <div className="filter-group">
                <div className="filter-label">Language</div>
                {langFilters.map(f => (
                  <label key={f} className="filter-check">
                    <input
                      type="checkbox"
                      checked={activeFilters.includes(f)}
                      onChange={() => toggleFilter(f)}
                    />
                    {f}
                  </label>
                ))}
              </div>
              <div className="filter-group">
                <div className="filter-label">Type</div>
                {typeFilters.map(f => (
                  <label key={f} className="filter-check">
                    <input
                      type="checkbox"
                      checked={activeFilters.includes(f)}
                      onChange={() => toggleFilter(f)}
                    />
                    {f}
                  </label>
                ))}
              </div>
              <div className="filter-group">
                <div className="filter-label">Min Popularity</div>
                <input type="range" className="popularity-slider" min="0" max="100" defaultValue="0" />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'Share Tech Mono' }}>
                  <span>0</span><span>100k+</span>
                </div>
              </div>
              {activeFilters.length > 0 && (
                <button className="btn-ghost" style={{ width: '100%', marginTop: 8 }} onClick={() => setActiveFilters([])}>
                  Clear Filters ({activeFilters.length})
                </button>
              )}
            </aside>

            {/* Projects grid */}
            <div>
              <div className="section-header">
                <div className="section-tag">Open Source</div>
                <h2 className="section-title">
                  <span className="grad-text-cyan-purple font-display">Popular</span> Projects
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 8 }}>
                  {filteredProjects.length} of {PROJECTS.length} projects
                </p>
              </div>

              {filteredProjects.length > 0 ? (
                <div className="projects-grid">
                  {filteredProjects.map(p => (
                    <ProjectCard key={p.id} p={p} />
                  ))}
                </div>
              ) : (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', borderRadius: 12 }}>
                  <div style={{ fontFamily: 'Orbitron', fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                    NO PROJECTS MATCH YOUR FILTERS
                  </div>
                  <button className="btn-ghost" style={{ marginTop: 16 }} onClick={() => { setActiveFilters([]); setSearchVal('') }}>
                    Reset All
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Recently Added ── */}
      <div style={{ position: 'relative', zIndex: 10, padding: '2rem 0' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 2rem' }}>
          <div className="section-header">
            <div className="section-tag">Fresh Releases</div>
            <h2 className="section-title">
              <span className="grad-text-cyan-purple font-display">Recently</span> Added
            </h2>
          </div>

          <div className="carousel-wrapper">
            <div className="carousel-track" ref={carouselRef}>
              {RECENT_PROJECTS.map(p => (
                <div key={p.id} style={{ flex: '0 0 300px' }}>
                  <ProjectCard p={p as any} compact />
                </div>
              ))}
            </div>
          </div>

          {/* Scroll controls */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <button
              className="btn-ghost"
              onClick={() => carouselRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
            >
              ← Prev
            </button>
            <button
              className="btn-ghost"
              onClick={() => carouselRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      {/* ── Project Detail ── */}
      <div id="docs" style={{ position: 'relative', zIndex: 10 }}>
        <div className="section">
          <div className="section-header">
            <div className="section-tag">Featured</div>
            <h2 className="section-title">
              <span className="grad-text-cyan-purple font-display">NEON UI KIT</span>{' '}
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85em' }}>v2.5.0</span>
            </h2>
          </div>

          <div className="detail-grid">
            {/* Main content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Video preview */}
              <div
                className="video-preview glass"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,245,255,0.04), rgba(180,78,255,0.04))',
                }}
              >
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gridTemplateRows: '1fr 1fr',
                  gap: 1,
                  opacity: 0.15,
                }}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} style={{
                      background: i % 2 === 0
                        ? 'linear-gradient(135deg, rgba(0,245,255,0.3), transparent)'
                        : 'linear-gradient(135deg, rgba(180,78,255,0.3), transparent)',
                    }} />
                  ))}
                </div>
                <div className="video-play-btn">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  fontFamily: 'Share Tech Mono',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                }}>
                  DEMO — Neon UI Kit Showcase 2026
                </div>
              </div>

              {/* Gallery */}
              <div className="gallery-thumbs">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="gallery-thumb"
                    style={{
                      background: `linear-gradient(135deg, rgba(${i % 2 === 0 ? '0,245,255' : '180,78,255'},0.08), rgba(${i % 2 === 0 ? '180,78,255' : '255,45,146'},0.06))`,
                    }}
                  />
                ))}
              </div>

              {/* README */}
              <div>
                <div style={{ marginBottom: '0.75rem', fontFamily: 'Orbitron', fontSize: '0.7rem', letterSpacing: '0.12em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  README.md
                </div>
                <div className="code-block">
                  <div><span className="cm"># NEON UI KIT — Modern Component Library</span></div>
                  <br />
                  <div><span className="cm">## Installation</span></div>
                  <div><span className="kw">npm</span> <span className="str">install</span> <span className="fn">@nexus/neon-ui-kit</span></div>
                  <br />
                  <div><span className="cm">## Quick Start</span></div>
                  <div><span className="kw">import</span> {'{ '}<span className="fn">NeonButton</span>{', '}<span className="fn">GlassCard</span>{' }'} <span className="kw">from</span> <span className="str">'@nexus/neon-ui-kit'</span></div>
                  <br />
                  <div><span className="kw">export default function</span> <span className="fn">App</span>() {'{'}</div>
                  <div>&nbsp;&nbsp;<span className="kw">return</span> &lt;<span className="fn">GlassCard</span> <span className="str">variant</span>=<span className="str">"cyan"</span>&gt;</div>
                  <div>&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="fn">NeonButton</span> <span className="str">glow</span>&gt;Launch&lt;/<span className="fn">NeonButton</span>&gt;</div>
                  <div>&nbsp;&nbsp;&lt;/<span className="fn">GlassCard</span>&gt;</div>
                  <div>{'}'}</div>
                  <br />
                  <div><span className="cm">## Features</span></div>
                  <div><span className="str">✓</span> <span className="num">47</span> glassmorphism components</div>
                  <div><span className="str">✓</span> Full TypeScript support</div>
                  <div><span className="str">✓</span> Zero runtime CSS-in-JS</div>
                  <div><span className="str">✓</span> Tree-shakeable exports</div>
                </div>
              </div>
            </div>

            {/* Sidebar panels */}
            <div className="sidebar-panel">
              <div className="info-panel glass-card">
                <h4>Project Info</h4>
                {[
                  ['License', 'MIT'],
                  ['Language', 'TypeScript'],
                  ['Stars', '12,347'],
                  ['Forks', '1,892'],
                  ['Issues', '34 open'],
                  ['Version', 'v2.5.0'],
                  ['Updated', '3 days ago'],
                  ['Size', '2.4 MB'],
                ].map(([label, value]) => (
                  <div key={label} className="info-row">
                    <span className="label">{label}</span>
                    <span className="value">{value}</span>
                  </div>
                ))}
              </div>

              <div className="info-panel glass-card">
                <h4>Downloads</h4>
                {[
                  { label: 'This week', val: '23,841', pct: 80 },
                  { label: 'This month', val: '847,293', pct: 95 },
                  { label: 'All time', val: '4.2M', pct: 100 },
                ].map(d => (
                  <div key={d.label} style={{ marginBottom: '0.75rem' }}>
                    <div className="info-row" style={{ marginBottom: 4 }}>
                      <span className="label">{d.label}</span>
                      <span className="value">{d.val}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${d.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="info-panel glass-card">
                <h4>Changelog</h4>
                {CHANGELOG.map(c => (
                  <div key={c.version} className="changelog-entry">
                    <div className="changelog-dot" style={{ background: c.color, boxShadow: `0 0 6px ${c.color}` }} />
                    <div>
                      <div className="changelog-version">{c.version} <span style={{ color: 'var(--text-muted)', fontFamily: 'Exo 2', fontWeight: 400 }}>· {c.date}</span></div>
                      <div className="changelog-text">{c.text}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card-actions">
                <button className="btn-neon-cyan" style={{ flex: 1 }}><span><DownloadIcon /> Download APK</span></button>
                <button className="btn-ghost">ZIP</button>
              </div>
              <button className="btn-neon-purple" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '0.6rem' }}>
                <GithubIcon /> View on GitHub
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer id="contact" style={{ position: 'relative', zIndex: 10 }}>
        <div className="footer-divider" style={{ maxWidth: 1400, margin: '0 auto' }} />
        <div className="footer">
          <div className="footer-grid">
            {/* Brand col */}
            <div className="footer-col">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '0.75rem' }}>
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                  <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" stroke="url(#lg2)" strokeWidth="1.5" fill="rgba(0,245,255,0.05)" />
                  <circle cx="14" cy="14" r="4" fill="url(#lg2)" opacity="0.9" />
                  <defs>
                    <linearGradient id="lg2" x1="0" y1="0" x2="28" y2="28">
                      <stop offset="0%" stopColor="#00f5ff" />
                      <stop offset="100%" stopColor="#b44eff" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="font-display grad-text-cyan-purple" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.1em' }}>
                  NEXUSHUB
                </span>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 260, marginBottom: '1rem' }}>
                The open-source project hub for the next generation of developers. Discover, build, and ship.
              </p>
              <div className="newsletter-input">
                <input placeholder="your@email.dev" />
                <button className="btn-neon-cyan"><span>Sub</span></button>
              </div>
              <div className="social-icons">
                {['GH', 'TW', 'DC', 'YT'].map(s => (
                  <button key={s} className="social-icon">
                    <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.6rem' }}>{s}</span>
                  </button>
                ))}
              </div>
            </div>

            {[
              {
                title: 'Explore',
                links: ['Popular Projects', 'Recently Added', 'Trending', 'Featured', 'All Categories'],
              },
              {
                title: 'Resources',
                links: ['Documentation', 'API Reference', 'Changelog', 'Status Page', 'Roadmap'],
              },
              {
                title: 'Support',
                links: ['Help Center', 'Community', 'Report Bug', 'Feature Request', 'Contact'],
              },
              {
                title: 'About Us',
                links: ['Mission', 'Team', 'Open Source', 'Privacy Policy', 'Terms'],
              },
            ].map(col => (
              <div key={col.title} className="footer-col">
                <h5>{col.title}</h5>
                {col.links.map(l => <a key={l} href="#">{l}</a>)}
              </div>
            ))}
          </div>

          <div className="footer-divider" />

          <div className="footer-bottom">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <span>© 2026 NexusHub. MIT Licensed.</span>
              <LiveVisitors />
            </div>
            <div style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              SYS_VER: 2.5.0 · NODE: EU-WEST-1 · UPTIME: 99.94%
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
