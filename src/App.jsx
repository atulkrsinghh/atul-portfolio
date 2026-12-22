import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { profile, stats, projects, experience, skillGroups, principles, aiPractices, aiPipeline } from './data.js'
import Background3D from './components/Background3D.jsx'

const MugScene      = lazy(() => import('./components/MugScene.jsx'))
const SkillSphere   = lazy(() => import('./components/SkillSphere.jsx'))
const GeometryScene = lazy(() => import('./components/GeometryScene.jsx'))

const FILTERS = [
  ['all', 'All'], ['frontend', 'Frontend'], ['backend', 'Backend'], ['3d', '3D'], ['ai', 'AI'],
]
const THEMES = ['paper', 'midnight', 'signal']

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'paper')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, setTheme]
}

function useScrollRef() {
  const ref = useRef(0)
  useEffect(() => {
    const fn = () => { ref.current = window.scrollY }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return ref
}

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// ─── Shared micro-components ──────────────────────────────────────────────────

function Counter({ value }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    const num = parseInt(value.replace(/\D/g, ''), 10)
    if (!num) return
    const suffix = value.replace(/[0-9]/g, '')
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      let cur = 0
      const inc = Math.ceil(num / 50)
      const tick = () => {
        cur = Math.min(cur + inc, num)
        el.textContent = cur + suffix
        if (cur < num) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [value])
  return <strong ref={ref}>{value}</strong>
}

function TiltCard({ children }) {
  const ref = useRef()
  function onMove(e) {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    ref.current.style.transform =
      `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-6px) scale(1.015)`
  }
  function onLeave() { ref.current.style.transform = '' }
  return (
    <article ref={ref} className="card" onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </article>
  )
}

function KindChips({ kind }) {
  return (
    <span className="kinds">
      {kind.map((k) => (
        <span key={k} className={`kind ${k}`}>
          {k === '3d' ? '3D' : k === 'ai' ? 'AI' : k}
        </span>
      ))}
    </span>
  )
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function ThemeSwitcher({ theme, setTheme }) {
  const icons = { paper: '☀', midnight: '◑', signal: '◆' }
  const labels = { paper: 'Paper', midnight: 'Midnight', signal: 'Signal' }
  return (
    <div className="theme-switcher" aria-label="Switch theme">
      {THEMES.map((t) => (
        <button key={t} className={t === theme ? 'on' : ''} onClick={() => setTheme(t)}
          title={labels[t]} aria-label={`${labels[t]} theme`}>
          {icons[t]}
        </button>
      ))}
    </div>
  )
}

function Nav({ theme, setTheme }) {
  return (
    <header className="nav">
      <a href="#top" className="logo">atul<span>.</span></a>
      <nav>
        <a href="#work">Work</a>
        <a href="#ai">AI</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact" className="nav-cta">Contact</a>
      </nav>
      <ThemeSwitcher theme={theme} setTheme={setTheme} />
    </header>
  )
}

// ─── HERO — three completely different layouts ────────────────────────────────

// Paper: editorial two-column, text left · 3D right
function HeroPaper() {
  return (
    <section className="hero hero--paper" id="top">
      <div className="hero-text">
        <p className="eyebrow">{profile.role} · {profile.location}</p>
        <h1>Hi, I'm Atul.<br /><em>{profile.tagline}</em></h1>
        <p className="lead">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#work">See my work</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </div>
        <ul className="hero-stack">
          {['React', 'Next.js', 'TypeScript', 'Node.js', 'Rails', 'Three.js'].map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
      <div className="hero-3d">
        <Suspense fallback={<div className="canvas-fallback" />}><MugScene /></Suspense>
        <p className="hint">Drag to spin · I built 3D mug previews like this for a print-on-demand editor</p>
      </div>
    </section>
  )
}

// Midnight: cinematic full-height, 3D scene filling entire right half,
// content is a dark-glass panel floating on the left
function HeroMidnight() {
  return (
    <section className="hero hero--midnight" id="top">
      <div className="hero-glass">
        <p className="eyebrow">{profile.role}</p>
        <h1>Hi, I'm<br />Atul.<br /><em>{profile.tagline}</em></h1>
        <p className="lead">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#work">See my work</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
        </div>
        <ul className="hero-stack">
          {['React', 'Next.js', 'TypeScript', 'Node.js', 'Rails', 'Three.js'].map((s) => <li key={s}>{s}</li>)}
        </ul>
        <span className="hero-loc">{profile.location}</span>
      </div>
      <div className="hero-3d hero-3d--midnight">
        <Suspense fallback={<div className="canvas-fallback" />}><MugScene /></Suspense>
        <p className="hint">Drag to spin</p>
      </div>
    </section>
  )
}

// Signal: bold typographic grid with large section number on left,
// asymmetric split, everything feels like a design publication
function HeroSignal() {
  return (
    <section className="hero hero--signal" id="top">
      <div className="signal-index">
        <span className="signal-num">01</span>
        <div className="signal-rule" />
        <span className="signal-label">INTRO</span>
      </div>
      <div className="hero-text">
        <p className="eyebrow">{profile.role} · {profile.location}</p>
        <h1>Hi, I'm Atul.<br /><em>{profile.tagline}</em></h1>
        <p className="lead">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#work">See my work</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </div>
        <ul className="hero-stack">
          {['React', 'Next.js', 'TypeScript', 'Node.js', 'Rails', 'Three.js'].map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
      <div className="hero-3d hero-3d--signal">
        <Suspense fallback={<div className="canvas-fallback" />}><MugScene /></Suspense>
        <p className="hint">Drag to spin · I built 3D mug previews like this for a print-on-demand editor</p>
      </div>
    </section>
  )
}

function Hero({ theme }) {
  if (theme === 'midnight') return <HeroMidnight />
  if (theme === 'signal')   return <HeroSignal />
  return <HeroPaper />
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

// Signal gets an oversized stacked-stats variant driven by CSS
function About({ theme }) {
  return (
    <section className={`section about about--${theme}`}>
      <div className={`stats stats--${theme} reveal`}>
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <Counter value={s.value} />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="section-head reveal">
        <p className="eyebrow">How I work</p>
        <h2>UI first, but I follow the data all the way down.</h2>
      </div>
      <div className="principles">
        {principles.map((p, i) => (
          <div key={p.title} className="principle reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <span className="num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── CRAFT (3D showpiece) ─────────────────────────────────────────────────────

function Craft({ theme }) {
  return (
    <section className="craft reveal">
      <div className="craft-inner">
        <div className="craft-text">
          <p className="eyebrow">The craft</p>
          <h2>Code that moves, renders, and feels alive.</h2>
          <p className="sub">From 3D product previews to animated storefronts — I care about the last 10% that makes an interface feel great.</p>
        </div>
        <div className="craft-scene">
          <Suspense fallback={<div className="canvas-fallback" />}>
            <GeometryScene theme={theme} />
          </Suspense>
        </div>
      </div>
    </section>
  )
}

// ─── WORK — three layouts ─────────────────────────────────────────────────────

function CardContent({ p }) {
  return (
    <>
      <div className="card-top">
        <span className="product">{p.product}</span>
        <KindChips kind={p.kind} />
      </div>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
    </>
  )
}

// Paper / Midnight: grid of tilt-cards
function WorkGrid({ shown }) {
  return (
    <div className="grid">
      {shown.map((p) => (
        <TiltCard key={p.title}><CardContent p={p} /></TiltCard>
      ))}
    </div>
  )
}

// Signal: numbered list — big index number + text, no card surface
function WorkList({ shown }) {
  return (
    <div className="list-work">
      {shown.map((p, i) => (
        <article key={p.title} className="list-item">
          <span className="list-idx">{String(i + 1).padStart(2, '0')}</span>
          <div className="list-body">
            <div className="card-top">
              <span className="product">{p.product}</span>
              <KindChips kind={p.kind} />
            </div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  )
}

function Work({ theme }) {
  const [filter, setFilter] = useState('all')
  const shown = projects.filter((p) => filter === 'all' || p.kind.includes(filter))
  return (
    <section className="section" id="work">
      <div className="section-head reveal">
        <p className="eyebrow">Selected work</p>
        <h2>Things I've built and shipped</h2>
      </div>
      <div className="filters" role="tablist">
        {FILTERS.map(([key, label]) => (
          <button key={key} role="tab" aria-selected={filter === key}
            className={filter === key ? 'on' : ''} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>
      {theme === 'signal' ? <WorkList shown={shown} /> : <WorkGrid shown={shown} />}
    </section>
  )
}

// ─── AI WORKFLOW ──────────────────────────────────────────────────────────────

function AIWorkflow() {
  const [step, setStep] = useState(0)
  const current = aiPipeline[step]
  return (
    <section className="section" id="ai">
      <div className="section-head reveal">
        <p className="eyebrow">How I build with AI</p>
        <h2>I ship more with AI by giving it less to read.</h2>
        <p className="sub">My ticket-to-QA workflow is a set of agent skills I built. Each one does one job and hands off to the next.</p>
      </div>
      <div className="pipeline reveal">
        <ol className="pipe-steps" role="tablist">
          {aiPipeline.map((p, i) => (
            <li key={p.step}>
              <button role="tab" aria-selected={i === step}
                className={i === step ? 'on' : i < step ? 'done' : ''}
                onClick={() => setStep(i)} onMouseEnter={() => setStep(i)}>
                <span className="pipe-num">0{i + 1}</span>
                <span className="pipe-name">{p.step}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="pipe-detail" key={step}>
          <code>/{current.skill.split(' · ').join('  /')}</code>
          <p>{current.text}</p>
        </div>
        <p className="pipe-caption">One command takes a Jira ticket to a reviewed, QA-verified fix.</p>
      </div>
      <div className="principles three">
        {aiPractices.map((p, i) => (
          <div key={p.title} className="principle reveal" style={{ transitionDelay: `${i * 70}ms` }}>
            <span className="num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── EXPERIENCE — three layouts ───────────────────────────────────────────────

function Experience({ theme }) {
  return (
    <section className={`section exp--${theme}`} id="experience">
      <div className="section-head reveal">
        <p className="eyebrow">Experience</p>
        <h2>Where I've worked</h2>
      </div>
      <ol className={`timeline timeline--${theme}`}>
        {experience.map((job, idx) => (
          <li key={job.company} className="job reveal">
            {/* Midnight gets a center-line dot */}
            {theme === 'midnight' && <span className="job-dot" />}
            <div className="job-meta">
              <span className="period">{job.period}</span>
              <span className="place">{job.place}</span>
            </div>
            <div className="job-body">
              <h3>{job.role} <span>@ {job.company}</span></h3>
              <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────

function Skills() {
  const [active, setActive] = useState(null)
  return (
    <section className="section" id="skills">
      <div className="section-head reveal">
        <p className="eyebrow">Skills</p>
        <h2>The toolbox</h2>
        <p className="sub">Drag the globe, or pick a group to highlight it.</p>
      </div>
      <div className="skills">
        <div className="sphere-wrap">
          <Suspense fallback={<div className="canvas-fallback" />}>
            <SkillSphere active={active} />
          </Suspense>
        </div>
        <div className="skill-groups">
          {Object.entries(skillGroups).map(([key, g]) => (
            <button key={key} className={`group ${active === key ? 'on' : ''}`}
              style={{ '--c': g.color }} onClick={() => setActive(active === key ? null : key)}
              aria-pressed={active === key}>
              <span className="group-label"><i />{g.label}</span>
              <span className="group-items">{g.items.join(' · ')}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <section className="section contact reveal" id="contact">
      <p className="eyebrow">Contact</p>
      <h2>Building something? Let's talk.</h2>
      <p className="sub">Open to full-stack and frontend-heavy roles, especially product teams working on AI, commerce or interactive 3D.</p>
      <div className="hero-actions center">
        <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [theme, setTheme] = useTheme()
  const scrollRef = useScrollRef()
  useReveal()
  return (
    <>
      <Background3D theme={theme} scrollRef={scrollRef} />
      <Nav theme={theme} setTheme={setTheme} />
      <main>
        <Hero theme={theme} />
        <About theme={theme} />
        <Craft theme={theme} />
        <Work theme={theme} />
        <AIWorkflow />
        <Experience theme={theme} />
        <Skills />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name} · Built with React & React Three Fiber</footer>
    </>
  )
}
