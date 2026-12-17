import { useEffect } from 'react';
import { Cpu, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>

        <div className="modal-meta-row">
          <span className="badge badge-accent">{project.category}</span>
          <span className="badge">{project.scope}</span>
        </div>

        <h3 id="project-modal-title" className="modal-title">
          {project.title}
        </h3>
        <p className="modal-subtitle">{project.subtitle}</p>
        <p className="modal-summary">{project.summary}</p>

        <div className="arch-box">
          <span className="section-mini-label">System Flow</span>
          <div className="arch-flow">
            {project.architecture.map((step, idx) => (
              <span key={step} className="arch-step-wrap">
                <span className="arch-pill">{step}</span>
                {idx < project.architecture.length - 1 && <span className="arch-arrow">→</span>}
              </span>
            ))}
          </div>
        </div>

        <span className="section-mini-label">Key Implementation Details</span>
        <ul className="modal-list">
          {project.highlights.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <div className="stack-row">
          {project.stack.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="modal-actions">
          {project.liveDemo ? (
            <a href={project.liveDemo} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
              <ExternalLink size={14} />
              Live Demo
            </a>
          ) : (
            <span className="hardware-tag">
              <Cpu size={14} />
              Physical ESP32 Hardware Build
            </span>
          )}
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
            <Github size={14} />
            GitHub Repository
          </a>
        </div>
      </div>
    </div>
  );
}
