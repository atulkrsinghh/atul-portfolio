import { lazy, Suspense, useEffect, useState } from 'react'
import { profile, stats, projects, experience, skillGroups, principles, aiPractices, aiPipeline } from './data.js'

// 3D is split out so text content paints first
const MugScene = lazy(() => import('./components/MugScene.jsx'))
const SkillSphere = lazy(() => import('./components/SkillSphere.jsx'))

const FILTERS = [
  ['all', 'All'],
  ['frontend', 'Frontend'],
  ['backend', 'Backend'],
  ['3d', '3D'],
  ['ai', 'AI'],
]

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="logo">atul<span>.</span></a>
      <nav>
        <a href="#work">Work</a>
        <a href="#ai">AI workflow</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact" className="nav-cta">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="eyebrow">{profile.role} · {profile.location}</p>
        <h1>
          Hi, I’m Atul.<br />
          <em>{profile.tagline}</em>
        </h1>
        <p className="lead">{profile.intro}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#work">See my work</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </div>
        <ul className="hero-stack">
          {['React', 'Next.js', 'TypeScript', 'Node.js', 'Ruby on Rails', 'Three.js'].map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
      <div className="hero-3d">
        <Suspense fallback={<div className="canvas-fallback" />}>
          <MugScene />
        </Suspense>
        <p className="hint">Drag to spin · I built 3D mug previews like this for a print-on-demand editor</p>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about">
      <div className="stats reveal">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <strong>{s.value}</strong>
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
          <div key={p.title} className="principle reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Work() {
  const [filter, setFilter] = useState('all')
  const shown = projects.filter((p) => filter === 'all' || p.kind.includes(filter))
  return (
    <section className="section" id="work">
      <div className="section-head reveal">
        <p className="eyebrow">Selected work</p>
        <h2>Things I’ve built and shipped</h2>
      </div>
      <div className="filters" role="tablist">
        {FILTERS.map(([key, label]) => (
          <button key={key} role="tab" aria-selected={filter === key} className={filter === key ? 'on' : ''} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => (
          <article key={p.title} className="card">
            <div className="card-top">
              <span className="product">{p.product}</span>
              <span className="kinds">
                {p.kind.map((k) => <span key={k} className={`kind ${k}`}>{k === '3d' ? '3D' : k === 'ai' ? 'AI' : k}</span>)}
              </span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function AIWorkflow() {
  const [step, setStep] = useState(0)
  const current = aiPipeline[step]
  return (
    <section className="section" id="ai">
      <div className="section-head reveal">
        <p className="eyebrow">How I build with AI</p>
        <h2>I ship more with AI by giving it less to read.</h2>
        <p className="sub">My ticket-to-QA workflow is a set of agent skills I built. Each one does one job and hands off to the next, so the agent only loads what it needs.</p>
      </div>
      <div className="pipeline reveal">
        <ol className="pipe-steps" role="tablist">
          {aiPipeline.map((p, i) => (
            <li key={p.step}>
              <button
                role="tab"
                aria-selected={i === step}
                className={i === step ? 'on' : i < step ? 'done' : ''}
                onClick={() => setStep(i)}
                onMouseEnter={() => setStep(i)}
              >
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
          <div key={p.title} className="principle reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-head reveal">
        <p className="eyebrow">Experience</p>
        <h2>Where I’ve worked</h2>
      </div>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company} className="job reveal">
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
            <button
              key={key}
              className={`group ${active === key ? 'on' : ''}`}
              style={{ '--c': g.color }}
              onClick={() => setActive(active === key ? null : key)}
              aria-pressed={active === key}
            >
              <span className="group-label"><i />{g.label}</span>
              <span className="group-items">{g.items.join(' · ')}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact reveal" id="contact">
      <p className="eyebrow">Contact</p>
      <h2>Building something? Let’s talk.</h2>
      <p className="sub">Open to full-stack and frontend-heavy roles, especially product teams working on AI, commerce or interactive 3D.</p>
      <div className="hero-actions center">
        <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <AIWorkflow />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name} · Built with React & React Three Fiber</footer>
    </>
  )
}
