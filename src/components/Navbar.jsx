import { Download, Moon, Search, Sun } from 'lucide-react';
import { profile } from '../data/resume';

const NAV_ITEMS = [
  { id: 'process', label: 'Process' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, activeSection, onOpenPalette }) {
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
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'is-active' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-trigger-btn"
            onClick={onOpenPalette}
            title="Quick Command Menu (Ctrl+K)"
            aria-label="Open quick command menu"
          >
            <Search size={14} />
            <span className="cmd-trigger-label">Search</span>
            <kbd>Ctrl+K</kbd>
          </button>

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
