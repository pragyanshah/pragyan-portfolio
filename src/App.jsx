import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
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
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero3DCore from './components/Hero3DCore';
import ProjectModal from './components/ProjectModal';
import { achievements, education, profile, projects, skillCategories } from './data/resume';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeSkillTab, setActiveSkillTab] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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

  return (
    <div className="app-shell">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{profile.availability}</span>
              </div>

              <h1 className="hero-title">
                Hi, I&apos;m <span className="text-accent">{profile.name}</span>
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

            <div className="hero-showcase card">
              <div className="showcase-head">
                <span className="section-mini-label" style={{ marginBottom: 0 }}>
                  Interactive 3D · Full-Stack · ESP32
                </span>
                <span className="location-chip">
                  <MapPin size={12} />
                  Palanpur, IN
                </span>
              </div>

              <div className="showcase-3d-wrap">
                <Hero3DCore theme={theme} />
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

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">Featured Work</span>
                <h2 className="section-title">Projects &amp; Live Builds</h2>
              </div>
              <p className="section-subtitle">
                End-to-end applications built from database schemas and REST APIs to Three.js interfaces and ESP32 hardware.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article key={project.id} className="card project-card">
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
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">Technical Stack</span>
                <h2 className="section-title">Skills &amp; Tools</h2>
              </div>
              <p className="section-subtitle">
                Full-stack web development, 3D browser graphics, microcontroller hardware, and modern design/AI tooling.
              </p>
            </div>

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
              {visibleSkills.map((category) => (
                <div key={category.id} className="card skill-card">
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
              ))}
            </div>
          </div>
        </section>

        {/* Education & Achievements Section */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">Background</span>
                <h2 className="section-title">Education &amp; Certifications</h2>
              </div>
            </div>

            <div className="edu-grid">
              <div className="card">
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

              <div className="card">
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
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section section-alt">
          <div className="container">
            <div className="card contact-card">
              <div>
                <span className="section-kicker">Get in Touch</span>
                <h2 className="section-title" style={{ marginBottom: '0.6rem' }}>
                  Looking for a Web / Full-Stack Internship
                </h2>
                <p className="contact-desc">
                  Feel free to reach out by email or phone for web, full-stack, Three.js, or embedded ESP32 opportunities.
                </p>
                <div className="hero-actions" style={{ marginBottom: 0 }}>
                  <a href={`mailto:${profile.email}`} className="btn btn-primary">
                    <Mail size={15} />
                    Email Pragyan
                  </a>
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
                    View Resume PDF
                  </a>
                </div>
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
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 {profile.name} · {profile.location}</span>
          <span>Built with React, Vite &amp; Three.js</span>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
