import { Download, Moon, Sun } from 'lucide-react';
import { profile } from '../data/resume';

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <span className="brand-badge">{profile.initials}</span>
          <span className="brand-text">
            <strong>{profile.name}</strong>
            <small>{profile.location}</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href={profile.resumeUrl}
            download="Pragyan_Shah_Resume.pdf"
            className="btn btn-primary btn-sm"
          >
            <Download size={14} />
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
