import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { profile, projects } from '../data/resume';

/**
 * Ctrl+K / Cmd+K Quick Command Palette for recruiters & visitors.
 */
export default function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const commands = useMemo(
    () => [
      { id: 'sec-projects', group: 'Navigate', label: 'Jump to Projects', action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'sec-process', group: 'Navigate', label: 'Jump to Engineering Workflow', action: () => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'sec-skills', group: 'Navigate', label: 'Jump to Skills & Stack', action: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'sec-education', group: 'Navigate', label: 'Jump to Education & Certifications', action: () => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'sec-contact', group: 'Navigate', label: 'Jump to Contact', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: `Inspect Case Study: ${p.title}`,
        action: () => onSelectProject(p),
      })),
      { id: 'copy-email', group: 'Actions', label: `Copy Email (${profile.email})`, icon: Copy, action: onCopyEmail },
      { id: 'open-resume', group: 'Actions', label: 'Open Resume PDF', icon: Download, action: () => window.open(profile.resumeUrl, '_blank', 'noopener') },
      { id: 'open-github', group: 'Links', label: 'Open GitHub Profile', icon: ExternalLink, action: () => window.open(profile.github, '_blank', 'noopener') },
      { id: 'toggle-theme', group: 'Preferences', label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, icon: theme === 'dark' ? Sun : Moon, action: onToggleTheme },
    ],
    [onCopyEmail, onSelectProject, onToggleTheme, theme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Quick Command Menu" onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={16} className="text-muted" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project, or section..."
            aria-label="Search commands"
          />
          <button type="button" className="cmd-close-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands found.</div>
          ) : (
            filtered.map((cmd) => {
              const Icon = cmd.icon || ArrowRight;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  className="cmd-item"
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                >
                  <span className="cmd-group">{cmd.group}</span>
                  <span className="cmd-label">{cmd.label}</span>
                  <Icon size={14} className="cmd-icon" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
