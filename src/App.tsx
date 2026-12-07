import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X, ExternalLink, Sparkles, Code2, BrainCircuit, Layers3, Award, GraduationCap, Download, Send } from 'lucide-react'
import Orb from './Orb'
import { certificates, education, profile, projects, skills } from './data'

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }
const nav = ['About', 'Skills', 'Projects', 'Education', 'Certificates', 'Contact']

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const categories = ['All', 'Web Development', 'AI / ML', 'Geospatial']
  const visibleProjects = projects.filter(p => filter === 'All' || p.category === filter)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">M<span>.</span></span><span>MADHAN R</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="visible" variants={fade} transition={{ duration: .6 }}>
              <div className="availability"><span className="pulse-dot" /> MCA STUDENT · DEVELOPER · AI/ML ENTHUSIAST</div>
              <p className="hero-kicker">HELLO, WORLD. I'M</p>
              <h1>Madhan <span>R.</span></h1>
              <h2 className="hero-role">Full Stack <span>Developer</span></h2>
              <p className="hero-description">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-ghost" href={`mailto:${profile.email}`}>Get in touch <Mail size={16} /></a>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
                <span className="social-line" /><span className="location"><MapPin size={14} /> {profile.location}</span>
              </div>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .86 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .15 }}>
            <div className="visual-ring ring-one" /><div className="visual-ring ring-two" />
            <Orb />
            <div className="floating-chip chip-code"><Code2 size={15} /> &lt;build /&gt;</div>
            <div className="floating-chip chip-ai"><BrainCircuit size={16} /> AI + IDEAS</div>
            <div className="visual-caption"><span>01 / CREATIVE ENGINEERING</span><span>SCROLL TO EXPLORE ↓</span></div>
          </motion.div>
          <a className="scroll-cue" href="#about"><ArrowDown size={16} /> SCROLL DOWN</a>
        </section>

        <section className="section-wrap content-section" id="about">
          <SectionTitle eyebrow="01 — ABOUT ME" title="Curious mind. Builder's mindset." text="A little about the person behind the code." />
          <div className="about-grid">
            <div className="about-main glass-card">
              <span className="card-icon"><Sparkles /></span>
              <h3>Turning ideas into <span>digital experiences.</span></h3>
              <p>I'm Madhan R, an MCA student at Jamal Mohamed College, Tiruchirappalli. I enjoy building web experiences, working with programming languages and exploring artificial intelligence and machine learning.</p>
              <p>My interests bring together frontend development, problem-solving and technology-driven ideas. I'm continuously learning and looking for opportunities to grow as a developer.</p>
              <div className="about-tags"><span>Web Development</span><span>Problem Solving</span><span>AI / ML</span></div>
            </div>
            <div className="about-side">
              <div className="mini-card glass-card"><Code2 /><div><strong>Frontend</strong><span>Designing responsive web interfaces</span></div></div>
              <div className="mini-card glass-card"><BrainCircuit /><div><strong>AI & Machine Learning</strong><span>Exploring intelligent solutions</span></div></div>
              <div className="mini-card glass-card"><Layers3 /><div><strong>Always Learning</strong><span>Building skills through projects</span></div></div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <SectionTitle eyebrow="02 — TOOLKIT" title="Skills & technologies" text="Technologies I have worked with and continue to develop." />
          <div className="skills-grid">
            {['Frontend', 'Programming', 'Database', 'AI / ML', 'Tools & Frameworks'].map(group => (
              <div className="skill-panel glass-card" key={group}>
                <h3>{group}</h3>
                {skills.filter(s => s.group === group).map(skill => (
                  <div className="skill-row" key={skill.name}>
                    <div className="skill-label"><span>{skill.name}</span><span className="skill-level">{['', 'Beginner', 'Basic', 'Intermediate', 'Advanced'][skill.level]}</span></div>
                    <div className="skill-track"><span style={{ width: `${skill.level * 25}%` }} /></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="skill-note">Skill levels are self-assessed and shown as a guide.</p>
        </section>

        <section className="section-wrap content-section" id="projects">
          <SectionTitle eyebrow="03 — SELECTED WORK" title="Projects that make ideas real." text="A selection of academic and personal projects across web development, geospatial analysis and machine learning." />
          <div className="filter-row">{categories.map(c => <button className={filter === c ? 'filter active' : 'filter'} key={c} onClick={() => setFilter(c)}>{c}</button>)}</div>
          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <motion.article className="project-card glass-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}>
                <div className="project-top"><span className="project-number">{project.number} / 06</span><span className="project-category">{project.category}</span></div>
                <div className="project-art"><div className="art-orbit" /><div className="art-symbol">{project.category === 'AI / ML' ? <BrainCircuit /> : project.category === 'Geospatial' ? <Layers3 /> : <Code2 />}</div><span className="art-index">{project.number}</span></div>
                <p className="project-date">{project.date}</p>
                <h3>{project.title}</h3><p className="project-description">{project.description}</p>
                <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-footer"><span>PROJECT OVERVIEW</span><ArrowUpRight size={17} /></div>
              </motion.article>
            ))}
          </div>
          <p className="project-note">Project repository links and live demos can be added in <code>src/data.ts</code> when available.</p>
        </section>

        <section className="section-wrap content-section" id="education">
          <SectionTitle eyebrow="04 — EDUCATION" title="Learning is a continuous journey." />
          <div className="timeline">
            {education.map((item, i) => <div className="timeline-item" key={item.course}><div className="timeline-dot" /><div className="timeline-card glass-card"><div className="timeline-meta"><span>{item.period}</span><span className="status">{item.status}</span></div><h3>{item.course}</h3><p>{item.college}</p></div><span className="timeline-index">0{i + 1}</span></div>)}
          </div>
        </section>

        <section className="section-wrap content-section" id="certificates">
          <SectionTitle eyebrow="05 — CREDENTIALS" title="Certificates & recognition." text="Certificate details can be updated as you collect the images and exact issuing information." />
          <div className="cert-grid">
            {certificates.map((cert, i) => <div className="cert-card glass-card" key={i}>
              <div className="cert-preview">{cert.image ? <img src={cert.image} alt={cert.title} /> : <div className="cert-placeholder"><Award /><span>IMAGE PLACEHOLDER</span><small>Add certificate image later</small></div>}</div>
              <div className="cert-info"><span className="cert-number">CERTIFICATE 0{i + 1}</span><h3>{cert.title}</h3><p>{cert.issuer} · {cert.year}</p></div>
            </div>)}
          </div>
          <div className="research-card glass-card">
            <div className="research-icon"><Award /></div>
            <div><span className="eyebrow">RESEARCH & ACHIEVEMENT · 2026</span><h3>International Conference on Advanced Computing (ICAC 2026)</h3><p className="research-paper">“Intelligent Food Recommendation System for Cystic Fibrosis”</p><p>Paper presentation · 2026</p></div>
            <span className="research-badge">PAPER PRESENTATION</span>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <SectionTitle eyebrow="06 — CONTACT" title="Have an idea? Let's connect." text="I'm open to conversations, collaborations and opportunities to learn and contribute." />
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
            <div className="contact-bottom"><div className="contact-location"><MapPin size={15} /> {profile.location}</div><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub <ExternalLink size={13} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ExternalLink size={13} /></a></div></div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">M<span>.</span></span><span>MADHAN R</span></a><span>Designed & built with curiosity · © {new Date().getFullYear()} Madhan R</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}