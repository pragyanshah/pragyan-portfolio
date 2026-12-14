import { useState } from 'react';
import { MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { education, honorSeals, profile, projects } from '../data/resume';
import { wuxiaAudio } from '../utils/wuxiaAudio';

const SUGGESTIONS = [
  'What does Pragyan build?',
  'Tell me about RocketForge 3D',
  'How does ESP32 Attendance work?',
  'Education, CPI & BizThon 2026',
];

function resolveAnswer(raw) {
  const q = raw.toLowerCase();
  if (q.includes('rocket') || q.includes('3d') || q.includes('three')) {
    const p = projects[0];
    return {
      text: `${p.title} (${p.scope}) is an interactive 3D rocket design app built with React, Three.js, Vite, Express, JWT & bcrypt. Users build from 7 parts, 12 materials, and 25 motors or Falcon 9/Saturn V presets with live CoG/CoP stability, X-ray/exploded views, procedural engine audio, and 4K export.`,
      target: 'artifacts',
      cta: 'Jump to Artifacts',
    };
  }
  if (q.includes('rajshree') || q.includes('store') || q.includes('shop') || q.includes('postgres')) {
    const p = projects[1];
    return {
      text: `${p.title} (${p.scope}) is a full-stack online electronics store with search, filters, saved cart, WhatsApp order links, and a protected admin panel (Cloudinary uploads, CSV bulk import, bcrypt + rate limiting) backed by Neon PostgreSQL and Express on Render.`,
      target: 'artifacts',
      cta: 'Jump to Artifacts',
    };
  }
  if (q.includes('esp32') || q.includes('attendance') || q.includes('fingerprint') || q.includes('r307s')) {
    const p = projects[2];
    return {
      text: `${p.title} connects an R307S fingerprint sensor to an ESP32 over UART. It serves an offline Wi-Fi/hotspot web dashboard directly from the board, saves data to LittleFS flash, exports Excel-ready CSV, and optionally logs to Google Sheets via Apps Script.`,
      target: 'artifacts',
      cta: 'Jump to Artifacts',
    };
  }
  if (q.includes('cpi') || q.includes('edu') || q.includes('bizthon') || q.includes('outskill') || q.includes('honor')) {
    return {
      text: `Pragyan is in Semester 6 of a ${education.degree} at ${education.school} (${education.period}) with ${education.cpi}. Achievements: ${honorSeals[0].title} (Top 10 participating teams) and ${honorSeals[1].title} (Outskill).`,
      target: 'honors',
      cta: 'Jump to Honors',
    };
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('github')) {
    return {
      text: `Reach Pragyan at ${profile.email}, explore code at github.com/pragyanshah, or connect via LinkedIn.`,
      target: 'summon',
      cta: 'Jump to Contact',
    };
  }
  return {
    text: `Pragyan Shah builds Full-Stack Web apps (Node.js, Express, PostgreSQL), Interactive 3D tools (React, Three.js), and Embedded IoT systems (ESP32, R307S UART). Explore RocketForge 3D, Rajshree Electronics, or Smart Attendance System.`,
    target: 'artifacts',
    cta: 'View All Projects',
  };
}

/**
 * Interactive floating Scroll Q&A Guide (问 · Ask Scroll).
 */
export default function AskScrollWidget({ onJumpToScene }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'guide',
      text: 'Ask anything about Pragyan’s 3D, Full-Stack, or ESP32 projects, CPI, or achievements.',
      target: null,
    },
  ]);

  const askQuestion = (text) => {
    const clean = text.trim();
    if (!clean) return;
    wuxiaAudio.playChime(0.07);
    const reply = resolveAnswer(clean);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'guide', text: reply.text, target: reply.target, cta: reply.cta },
    ]);
    setInput('');
  };

  return (
    <div className="ask-widget-wrap">
      {open && (
        <div className="ask-panel" role="dialog" aria-label="Ask Pragyan's Scroll">
          <div className="ask-panel-head">
            <span className="ask-head-title">
              <Sparkles size={14} />
              <span>问 · Scroll Guide</span>
            </span>
            <button
              type="button"
              className="ask-close"
              onClick={() => setOpen(false)}
              aria-label="Close Scroll Guide"
            >
              <X size={15} />
            </button>
          </div>

          <div className="ask-log">
            {messages.map((m, idx) => (
              <div key={idx} className={`ask-msg ${m.role === 'user' ? 'is-user' : 'is-guide'}`}>
                <p>{m.text}</p>
                {m.target && (
                  <button
                    type="button"
                    className="ask-jump-btn"
                    onClick={() => {
                      onJumpToScene(m.target);
                      setOpen(false);
                    }}
                  >
                    {m.cta} →
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="ask-suggestions">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                className="ask-chip"
                onClick={() => askQuestion(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <form
            className="ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, stack, CPI..."
              aria-label="Ask a question"
            />
            <button type="submit" aria-label="Send question">
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="ask-trigger-btn"
        onClick={() => {
          setOpen((v) => !v);
          wuxiaAudio.playChime(0.07);
        }}
        aria-expanded={open}
      >
        <span className="ask-trigger-cn">问</span>
        <MessageSquare size={15} />
        <span>Ask Scroll</span>
      </button>
    </div>
  );
}
