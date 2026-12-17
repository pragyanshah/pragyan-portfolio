import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  Award,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero3DCore from './components/Hero3DCore';
import ProjectModal from './components/ProjectModal';
import AmbientMotionCanvas from './components/AmbientMotionCanvas';
import ScrollReveal from './components/ScrollReveal';
import CommandPalette from './components/CommandPalette';
import { achievements, education, profile, projects, skillCategories } from './data/resume';

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Layers,
    title: 'Design & 3D Interfaces',
    detail: 'Interactive browser experiences crafted with React, Three.js, Vite, and Figma.',
    tags: ['React', 'Three.js', 'Figma'],
  },
  {
    step: '02',
    icon: Server,
    title: 'APIs, Auth & Databases',
    detail: 'PostgreSQL schemas, Express REST APIs, JWT/session security, bcrypt & rate limiting.',
    tags: ['Node.js', 'Express', 'PostgreSQL'],
  },
  {
    step: '03',
    icon: Cpu,
    title: 'Hardware & Live Hosting',
    detail: 'ESP32 UART sensor firmware, LittleFS dashboards, Vercel, Render & Neon deployments.',
    tags: ['ESP32', 'UART', 'Vercel / Render'],
  },
];

const MARQUEE_ITEMS = [
  'React',
  'Three.js',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Python',
  'C++',
  'ESP32',
  'UART',
  'Vite',
  'JWT Auth',
  'Vercel',
  'Render',
  'Figma',
  'Google Apps Script',
];

export default function App() {
  const progressBarRef = useRef(null);
  const progressRingRef = useRef(null);

  const [theme, setTheme] = useState('dark');
  const [activeSkillTab, setActiveSkillTab] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedField, setCopiedField] = useState(null);
  const [activeSection, setActiveSection] = useState('top');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [msgName, setMsgName] = useState('');
  const [msgBody, setMsgBody] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll effects: top bar progress, circular Back-to-Top SVG ring, & Scroll-Spy active nav
  useEffect(() => {
    const sections = ['process', 'projects', 'skills', 'education', 'contact'];
    const circumference = 113.1;

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / max));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (progressRingRef.current) {
        progressRingRef.current.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(2);
      }
      setShowTopBtn(y > 380);

      const marker = y + 160;
      let current = 'top';
      for (let i = 0; i < sections.length; i += 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= marker) {
          current = sections[i];
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleSkills =
    activeSkillTab === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeSkillTab);

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      if (key === 'email') window.location.href = `mailto:${text}`;
    }
  };

  const handleCardSpotlight = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const handleSendNote = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${msgName.trim() || 'Recruiter / Visitor'}`
    );
    const body = encodeURIComponent(msgBody.trim() || 'Hi Pragyan, I saw your portfolio and would like to connect.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="app-shell">
      {/* Top Scroll Progress Line */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-fill" />
      </div>

      {/* Subtle Interactive Constellation Canvas */}
      <AmbientMotionCanvas theme={theme} />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="top" className="main-layer">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{profile.availability}</span>
              </div>

              <h1 className="hero-title">
                Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
              </h1>
              <p className="hero-role">{profile.role}</p>
              <p className="hero-summary">{profile.summary}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                  <ArrowDownRight size={16} />
                </a>
                <a
                  href={profile.resumeUrl}
                  download="Pragyan_Shah_Resume.pdf"
                  className="btn btn-outline"
                >
                  <Download size={16} />
                  Download Resume
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Contact Me
                </a>
              </div>

              <div className="hero-links">
                <a href={profile.github} target="_blank" rel="noreferrer" className="inline-link">
                  <Github size={15} />
                  github.com/pragyanshah
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-link">
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <a href={`mailto:${profile.email}`} className="inline-link">
                  <Mail size={15} />
                  {profile.email}
                </a>
                <a href={profile.phoneHref} className="inline-link">
                  <Phone size={15} />
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="hero-showcase card spotlight-card" onPointerMove={handleCardSpotlight}>
              <div className="showcase-head">
                <span className="telemetry-tag">
                  <span className="telemetry-pulse" />
                  3D · FULL-STACK · ESP32
                </span>
                <span className="location-chip">
                  <MapPin size={12} />
                  Palanpur, IN
                </span>
              </div>

              <div className="showcase-3d-wrap">
                <div className="orbit-grid-bg" aria-hidden="true" />
                <Hero3DCore theme={theme} />
                <span className="hud-corner-note">DRAG / HOVER 3D CORE</span>
              </div>

              <div className="metrics-grid">
                {profile.metrics.map((metric) => (
                  <div key={metric.label} className="metric-box">
                    <span className="metric-label">{metric.label}</span>
                    <strong className="metric-value">{metric.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Smooth Scrolling Tech Stack Marquee */}
        <div className="marquee-band" aria-label="Core Technologies">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                <span className="marquee-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Animated Engineering Workflow Section */}
        <section id="process" className="section">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <div>
                  <span className="section-kicker">End-to-End Execution</span>
                  <h2 className="section-title">How I Build Products</h2>
                </div>
                <p className="section-subtitle">
                  From interactive React &amp; Three.js interfaces down to PostgreSQL security and ESP32 hardware.
                </p>
              </div>
            </ScrollReveal>

            <div className="workflow-grid">
              <div className="workflow-beam" aria-hidden="true" />
              {WORKFLOW_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.step} delay={idx * 90}>
                    <div className="card spotlight-card workflow-card" onPointerMove={handleCardSpotlight}>
                      <div className="workflow-top">
                        <span className="workflow-step-badge">{item.step}</span>
                        <span className="workflow-icon-box">
                          <Icon size={18} />
                        </span>
                      </div>
                      <h3 className="workflow-title">{item.title}</h3>
                      <p className="workflow-desc">{item.detail}</p>
                      <div className="stack-row" style={{ marginBottom: 0 }}>
                        {item.tags.map((t) => (
                          <span key={t} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section section-alt">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <div>
                  <span className="section-kicker">Featured Work</span>
                  <h2 className="section-title">Projects &amp; Live Builds</h2>
                </div>
                <p className="section-subtitle">
                  Click Case Study on any build for system architecture flows and engineering details.
                </p>
              </div>
            </ScrollReveal>

            <div className="projects-grid">
              {projects.map((project, idx) => (
                <ScrollReveal key={project.id} delay={idx * 95}>
                  <article
                    className="card spotlight-card project-card"
                    style={{ height: '100%' }}
                    onPointerMove={handleCardSpotlight}
                  >
                    <div>
                      <div className="project-top">
                        <span className="badge badge-accent">{project.category}</span>
                        <span className="project-num">{project.index}</span>
                      </div>

                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-sub">
                        {project.subtitle} · <span>{project.scope}</span>
                      </p>
                      <p className="project-desc">{project.summary}</p>

                      <div className="stack-row">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tech-chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-footer">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        <FolderGit2 size={14} />
                        Case Study
                      </button>

                      {project.liveDemo ? (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <ExternalLink size={14} />
                          Live Demo
                        </a>
                      ) : (
                        <span className="hardware-tag">
                          <Cpu size={13} />
                          Hardware Build
                        </span>
                      )}

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github size={14} />
                        GitHub
                      </a>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <div>
                  <span className="section-kicker">Technical Stack</span>
                  <h2 className="section-title">Skills &amp; Tools</h2>
                </div>
                <p className="section-subtitle">
                  Full-stack web development, 3D browser graphics, microcontroller hardware, and modern design/AI tooling.
                </p>
              </div>
            </ScrollReveal>

            <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
              <button
                type="button"
                role="tab"
                aria-selected={activeSkillTab === 'all'}
                className={`filter-tab ${activeSkillTab === 'all' ? 'is-active' : ''}`}
                onClick={() => setActiveSkillTab('all')}
              >
                All Categories
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSkillTab === cat.id}
                  className={`filter-tab ${activeSkillTab === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveSkillTab(cat.id)}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="skills-grid">
              {visibleSkills.map((category, idx) => (
                <ScrollReveal key={category.id} delay={idx * 55}>
                  <div
                    className="card spotlight-card skill-card"
                    style={{ height: '100%' }}
                    onPointerMove={handleCardSpotlight}
                  >
                    <div className="skill-card-head">
                      <Code2 size={16} className="text-accent" />
                      <h3>{category.title}</h3>
                    </div>
                    <div className="stack-row" style={{ marginBottom: 0 }}>
                      {category.items.map((item) => (
                        <span key={item} className="tech-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Achievements Section */}
        <section id="education" className="section section-alt">
          <div className="container">
            <ScrollReveal>
              <div className="section-header">
                <div>
                  <span className="section-kicker">Background</span>
                  <h2 className="section-title">Education &amp; Certifications</h2>
                </div>
              </div>
            </ScrollReveal>

            <div className="edu-grid">
              <ScrollReveal>
                <div className="card spotlight-card" style={{ height: '100%' }} onPointerMove={handleCardSpotlight}>
                  <div className="card-icon-title">
                    <GraduationCap size={20} className="text-accent" />
                    <h3>Education</h3>
                  </div>
                  <h4 className="edu-degree">{education.degree}</h4>
                  <p className="edu-school">{education.institution}</p>
                  <div className="edu-badges">
                    <span className="badge badge-accent">{education.period}</span>
                    <span className="badge badge-success">CPI: {education.cpi}</span>
                  </div>
                  <p className="edu-note">{education.note}</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={90}>
                <div className="card spotlight-card" style={{ height: '100%' }} onPointerMove={handleCardSpotlight}>
                  <div className="card-icon-title">
                    <Award size={20} className="text-accent" />
                    <h3>Achievements &amp; Certificates</h3>
                  </div>
                  <div className="award-list">
                    {achievements.map((item) => (
                      <div key={item.title} className="award-item">
                        <div>
                          <h4>{item.title}</h4>
                          <p className="award-issuer">{item.issuer}</p>
                          <p className="award-desc">{item.description}</p>
                        </div>
                        <span className="badge">{item.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="container">
            <ScrollReveal>
              <div className="card spotlight-card contact-card" onPointerMove={handleCardSpotlight}>
                <div>
                  <span className="section-kicker">Get in Touch</span>
                  <h2 className="section-title" style={{ marginBottom: '0.6rem' }}>
                    Looking for a Web / Full-Stack Internship
                  </h2>
                  <p className="contact-desc">
                    Send a quick note below or reach out directly via email or phone for web, Three.js, or ESP32 opportunities.
                  </p>

                  <form className="contact-form" onSubmit={handleSendNote}>
                    <input
                      type="text"
                      value={msgName}
                      onChange={(e) => setMsgName(e.target.value)}
                      placeholder="Your name or company"
                      aria-label="Your name"
                    />
                    <textarea
                      rows={3}
                      value={msgBody}
                      onChange={(e) => setMsgBody(e.target.value)}
                      placeholder="Hi Pragyan, let's connect about..."
                      aria-label="Your message"
                    />
                    <div className="hero-actions" style={{ marginBottom: 0 }}>
                      <button type="submit" className="btn btn-primary">
                        <Send size={15} />
                        Open in Email App
                      </button>
                      <a href={profile.phoneHref} className="btn btn-outline">
                        <Phone size={15} />
                        Call {profile.phone}
                      </a>
                      <a
                        href={profile.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost"
                      >
                        <ExternalLink size={15} />
                        Resume PDF
                      </a>
                    </div>
                  </form>
                </div>

                <div className="contact-ledger">
                  <div className="contact-row">
                    <div>
                      <span className="contact-label">Email</span>
                      <div className="contact-val">{profile.email}</div>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => handleCopy(profile.email, 'email')}
                    >
                      {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                      {copiedField === 'email' ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="contact-row">
                    <div>
                      <span className="contact-label">Phone</span>
                      <div className="contact-val">{profile.phone}</div>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => handleCopy(profile.phone, 'phone')}
                    >
                      {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                      {copiedField === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  <div className="contact-row">
                    <div>
                      <span className="contact-label">GitHub</span>
                      <div className="contact-val">github.com/pragyanshah</div>
                    </div>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="copy-btn">
                      Open
                    </a>
                  </div>

                  <div className="contact-row">
                    <div>
                      <span className="contact-label">LinkedIn</span>
                      <div className="contact-val">red-crimson-9aab74419</div>
                    </div>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="copy-btn">
                      Open
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 {profile.name} · {profile.location}</span>
          <span>Built with React, Vite &amp; Three.js · Press Ctrl+K for Quick Jump</span>
        </div>
      </footer>

      {/* Circular Scroll Progress Back-to-Top Button */}
      <button
        type="button"
        className={`back-to-top ${showTopBtn ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll back to top"
        title="Back to top"
      >
        <svg className="top-progress-ring" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
          <circle cx="22" cy="22" r="18" stroke="var(--border)" strokeWidth="2.5" fill="none" />
          <circle
            ref={progressRingRef}
            cx="22"
            cy="22"
            r="18"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeDasharray="113.1"
            strokeDashoffset="113.1"
            strokeLinecap="round"
            fill="none"
            transform="rotate(-90 22 22)"
          />
        </svg>
        <ArrowUp size={16} />
      </button>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onSelectProject={setSelectedProject}
        onCopyEmail={() => handleCopy(profile.email, 'email')}
      />
    </div>
  );
}
