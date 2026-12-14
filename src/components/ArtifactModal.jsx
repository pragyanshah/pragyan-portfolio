import { useEffect } from 'react';
import { Cpu, ExternalLink, Github, X } from 'lucide-react';
import { CloudCorners } from './WuxiaMotifs';

/**
 * Interactive artifact inspection scroll modal with pop entrance.
 */
export default function ArtifactModal({ project, onClose }) {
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
      aria-labelledby="artifact-modal-title"
      onClick={onClose}
    >
      <div className="artifact-modal" onClick={(e) => e.stopPropagation()}>
        <CloudCorners />
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close artifact scroll"
        >
          <X size={18} />
        </button>

        <div className="artifact-rank-wrap" style={{ marginBottom: '0.85rem' }}>
          <span className="artifact-cn-num">{project.cnNumeral}</span>
          <div>
            <span className="artifact-rank">{project.rank} · {project.scope}</span>
            <span className="artifact-realm">{project.realmTag}</span>
          </div>
        </div>

        <h3 id="artifact-modal-title" className="artifact-title" style={{ fontSize: '1.75rem' }}>
          {project.title}
        </h3>
        <p className="artifact-subtitle">{project.subtitle}</p>
        <p className="artifact-summary">{project.summary}</p>

        <div className="pipeline-strip">
          {project.pipeline.map((step) => (
            <div key={step} className="pipeline-step">
              <span className="pipeline-dot" aria-hidden="true" />
              <span>{step}</span>
            </div>
          ))}
        </div>

        <span className="honor-kicker" style={{ marginBottom: '0.55rem' }}>
          FORGING RECORDS · ENGINEERING DETAILS
        </span>
        <ul className="highlights-ul">
          {project.highlights.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <div className="tech-pills">
          {project.stack.map((item) => (
            <span key={item} className="tech-pill">
              {item}
            </span>
          ))}
        </div>

        <div className="artifact-actions">
          {project.liveDemo ? (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="btn-jade btn-sm"
            >
              <ExternalLink size={14} />
              Launch Live Demo
            </a>
          ) : (
            <span className="hardware-seal">
              <Cpu size={14} />
              Physical ESP32 Hardware Build
            </span>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-gold-outline btn-sm"
          >
            <Github size={14} />
            GitHub Repository
          </a>
        </div>
      </div>
    </div>
  );
}
