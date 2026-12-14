import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  ScrollText,
  Sparkles,
  Zap,
} from 'lucide-react';
import CelestialAstrolabe3D from './components/CelestialAstrolabe3D';
import WebGLMistShader from './components/WebGLMistShader';
import MotionGraphicsCanvas from './components/MotionGraphicsCanvas';
import MouseClickEffect from './components/MouseClickEffect';
import ArtifactModal from './components/ArtifactModal';
import AskScrollWidget from './components/AskScrollWidget';
import {
  BaguaCrest,
  CloudCorners,
  HonorSealBadge,
} from './components/WuxiaMotifs';
import {
  BottomScrollRoller,
  DeckleArtifactCard,
  HangingMasterySlip,
  IndexPopDrawer,
  ParallaxStageBackdrop,
  TopScrollRoller,
} from './components/ScrollStageLayers';
import {
  ArtifactMotionGlyph,
  ChapterMotionCrest,
  HeroBaguaOrbitArt,
} from './components/SlideMotionArt';
import {
  education,
  honorSeals,
  masteryPillars,
  profile,
  projects,
} from './data/resume';
import { wuxiaAudio } from './utils/wuxiaAudio';
import { windField } from './utils/windPhysics';

const CHAPTERS = [
  {
    id: 'sanctum',
    cn: '道',
    title: 'Sanctum',
    sub: 'Intro & Overview',
    atmosphereName: '初曦 · Dawn Mist',
    skyGradient: 'linear-gradient(180deg, #05110f 0%, #0a201b 55%, #071411 100%)',
    mistColor: [16, 185, 129],
    mistAmount: 0.45,
  },
  {
    id: 'lineage',
    cn: '一',
    title: 'Lineage',
    sub: 'About & Education',
    atmosphereName: '朝露 · Morning Jade',
    skyGradient: 'linear-gradient(180deg, #071612 0%, #0e261f 55%, #081713 100%)',
    mistColor: [52, 211, 153],
    mistAmount: 0.42,
  },
  {
    id: 'mastery',
    cn: '二',
    title: 'Mastery',
    sub: 'Swaying Craft Slips',
    atmosphereName: '天枢 · Golden Zenith',
    skyGradient: 'linear-gradient(180deg, #0b1812 0%, #14281d 55%, #091510 100%)',
    mistColor: [212, 175, 55],
    mistAmount: 0.38,
  },
  {
    id: 'artifacts',
    cn: '三',
    title: 'Artifacts',
    sub: 'Forged Builds',
    atmosphereName: '赤焰 · Forge Dusk',
    skyGradient: 'linear-gradient(180deg, #130b0d 0%, #1c1316 55%, #0c090a 100%)',
    mistColor: [220, 75, 70],
    mistAmount: 0.44,
  },
  {
    id: 'honors',
    cn: '四',
    title: 'Honors',
    sub: 'Imperial Seals',
    atmosphereName: '紫宸 · Imperial Seal',
    skyGradient: 'linear-gradient(180deg, #091116 0%, #121d24 55%, #070e12 100%)',
    mistColor: [226, 188, 74],
    mistAmount: 0.4,
  },
  {
    id: 'summon',
    cn: '五',
    title: 'Contact',
    sub: 'Email, Links & Resume',
    atmosphereName: '星夜 · Starlit Night',
    skyGradient: 'linear-gradient(180deg, #040b0a 0%, #081513 55%, #040908 100%)',
    mistColor: [16, 185, 129],
    mistAmount: 0.48,
  },
];

function normalizeSkillMatch(skill, stack) {
  const s = skill.toLowerCase();
  return stack.some((tech) => {
    const t = tech.toLowerCase();
    return (
      t.includes(s) ||
      s.includes(t) ||
      (s.includes('jwt') && t.includes('jwt')) ||
      (s.includes('bcrypt') && t.includes('bcrypt')) ||
      (s.includes('c++') && t.includes('c++')) ||
      (s.includes('html') && t.includes('html')) ||
      (s.includes('css') && t.includes('css')) ||
      (s.includes('r307s') && t.includes('r307s')) ||
      (s.includes('uart') && t.includes('uart')) ||
      (s.includes('apps script') && t.includes('apps script'))
    );
  });
}

export default function App() {
  const trackRef = useRef(null);
  const sceneOffsetsRef = useRef([]);
  const lastChapterRef = useRef('sanctum');
  const seenChaptersRef = useRef({ sanctum: true });
  const sunRef = useRef(null);
  const moonRef = useRef(null);
  const farRidgeRef = useRef(null);
  const midRidgeRef = useRef(null);
  const topRollerCylRef = useRef(null);
  const botRollerCylRef = useRef(null);

  const [trackHeight, setTrackHeight] = useState(5400);
  const [activeChapterId, setActiveChapterId] = useState('sanctum');
  const [seenChapters, setSeenChapters] = useState({ sanctum: true });
  const [indexOpen, setIndexOpen] = useState(false);
  const [selectedArtifact, setSelectedArtifact] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [surgeKey, setSurgeKey] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [cardTabs, setCardTabs] = useState({});
  const [stampedHonor, setStampedHonor] = useState(null);

  // Measure track height & scene vertical offsets cleanly
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    const measure = () => {
      const total = el.scrollHeight;
      setTrackHeight(total);
      sceneOffsetsRef.current = CHAPTERS.map((ch) => {
        const node = document.getElementById(ch.id);
        return { id: ch.id, top: node ? node.offsetTop : 0 };
      });
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(el);
    window.addEventListener('resize', measure);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [selectedSkill, cardTabs]);

  // Zero-re-render damped fixed-stage camera & parallax loop
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let camY = window.scrollY;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const dt = now - lastTime;
      lastTime = now;

      const maxTravel = Math.max(1, trackHeight - window.innerHeight);
      const targetY = Math.max(0, Math.min(maxTravel, window.scrollY));
      const prevCam = camY;

      if (prefersReducedMotion) {
        camY = targetY;
      } else {
        camY += (targetY - camY) * 0.16;
        if (Math.abs(targetY - camY) < 0.25) camY = targetY;
      }

      const velocity = camY - prevCam;
      windField.step(now, dt, velocity, prefersReducedMotion);
      wuxiaAudio.updateWind(velocity);

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(0, ${(-camY).toFixed(2)}px, 0)`;
      }

      const progress = Math.min(1, Math.max(0, camY / maxTravel));

      // Update parallax & rollers directly on DOM (ZERO React re-renders!)
      if (sunRef.current) {
        sunRef.current.style.top = `${(18 + progress * 46).toFixed(2)}%`;
        sunRef.current.style.left = `${(16 + progress * 14).toFixed(2)}%`;
        sunRef.current.style.opacity = String(Math.max(0.15, 0.85 - progress * 0.9).toFixed(2));
      }
      if (moonRef.current) {
        moonRef.current.style.top = `${(72 - progress * 56).toFixed(2)}%`;
        moonRef.current.style.left = `${(82 - progress * 12).toFixed(2)}%`;
        moonRef.current.style.opacity = String(Math.min(0.95, 0.2 + progress * 0.95).toFixed(2));
      }
      if (farRidgeRef.current) {
        farRidgeRef.current.style.transform = `translate3d(0, ${Math.round(progress * 74)}px, 0)`;
      }
      if (midRidgeRef.current) {
        midRidgeRef.current.style.transform = `translate3d(0, ${Math.round(progress * 34)}px, 0)`;
      }
      if (topRollerCylRef.current) {
        topRollerCylRef.current.style.backgroundPosition = `${Math.round(progress * 260)}px 0, 0 0`;
      }
      if (botRollerCylRef.current) {
        botRollerCylRef.current.style.backgroundPosition = `${Math.round(-progress * 260)}px 0, 0 0`;
      }

      // Only trigger React state when active chapter actually changes
      const marker = camY + window.innerHeight * 0.38;
      const seenMarker = camY + window.innerHeight * 0.78;
      const offsets = sceneOffsetsRef.current;
      let current = CHAPTERS[0].id;
      let seenDirty = false;
      for (let i = 0; i < offsets.length; i += 1) {
        if (offsets[i].top <= marker) {
          current = offsets[i].id;
        }
        if (offsets[i].top <= seenMarker && !seenChaptersRef.current[offsets[i].id]) {
          seenChaptersRef.current[offsets[i].id] = true;
          seenDirty = true;
        }
      }
      if (current !== lastChapterRef.current) {
        lastChapterRef.current = current;
        setActiveChapterId(current);
      }
      if (seenDirty) {
        setSeenChapters({ ...seenChaptersRef.current });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [trackHeight]);

  const triggerSurge = () => {
    setSurgeKey((prev) => prev + 1);
    windField.addGust(Math.random() > 0.5 ? 1 : -1, 1.4);
  };

  const jumpToChapter = (id) => {
    const found = sceneOffsetsRef.current.find((s) => s.id === id);
    const top = found ? found.top : 0;
    window.scrollTo({ top, behavior: 'smooth' });
    triggerSurge();
    wuxiaAudio.playChime(0.11);
  };

  const currentIdx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const activeChapter = CHAPTERS[currentIdx] || CHAPTERS[0];

  const stepChapter = (delta) => {
    const nextIdx = Math.max(0, Math.min(CHAPTERS.length - 1, currentIdx + delta));
    jumpToChapter(CHAPTERS[nextIdx].id);
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    wuxiaAudio.setEnabled(next);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      wuxiaAudio.playChime(0.1, 880);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const matchedProjects = selectedSkill
    ? projects.filter((p) => normalizeSkillMatch(selectedSkill, p.stack))
    : [];

  return (
    <div className="emaki-vertical-root" style={{ height: `${trackHeight}px` }}>
      <div className="stage-sticky">
        {/* Continuous Atmosphere, Sun/Moon Arc & Shan-Shui Mountains */}
        <ParallaxStageBackdrop
          activeAtmosphere={activeChapter}
          sunRef={sunRef}
          moonRef={moonRef}
          farRidgeRef={farRidgeRef}
          midRidgeRef={midRidgeRef}
        />

        {/* Three.js 3D Celestial Bagua Astrolabe */}
        <CelestialAstrolabe3D surgeKey={surgeKey} />

        {/* WebGL GLSL Procedural Cloud-Mist Shader */}
        <WebGLMistShader
          scrollProgress={currentIdx / (CHAPTERS.length - 1)}
          mistColor={activeChapter.mistColor}
          mistAmount={activeChapter.mistAmount}
        />

        {/* Wind-Driven Motion Canvas: Crane Flocks, Qi Silk Ribbons & Blossom Petals */}
        <MotionGraphicsCanvas />

        {/* Top & Bottom Rotating Scroll Rollers (Up & Down) */}
        <TopScrollRoller cylRef={topRollerCylRef} />
        <BottomScrollRoller cylRef={botRollerCylRef} />

        {/* Minimal 3-Zone Floating Header */}
        <header className="imperial-header">
          <button
            type="button"
            className="brand-crest-btn"
            onClick={() => jumpToChapter('sanctum')}
          >
            <BaguaCrest size={34} />
            <span>
              <span className="brand-title">{profile.name}</span>
              <span className="brand-cn">{profile.chineseTitle}</span>
            </span>
          </button>

          <div className="live-realm-pill" aria-live="polite">
            <span className="live-realm-cn">{activeChapter.cn}</span>
            <span className="live-realm-en">{activeChapter.atmosphereName}</span>
          </div>

          <div className="header-tools">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="tool-btn tool-btn-cta"
            >
              Resume ↗
            </a>
            <button
              type="button"
              className="tool-btn"
              onClick={() => jumpToChapter('summon')}
            >
              Contact
            </button>
            <button
              type="button"
              className={`tool-btn ${soundEnabled ? 'is-sound-on' : ''}`}
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              title="Toggle Guzheng & Wind Audio"
            >
              <span style={{ fontFamily: 'var(--font-cn)', color: 'var(--gold-bright)' }}>音</span>
              <span className="sound-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
            <button
              type="button"
              className="tool-btn"
              onClick={() => setIndexOpen(true)}
              aria-expanded={indexOpen}
            >
              <span style={{ fontFamily: 'var(--font-cn)', color: 'var(--gold-bright)' }}>目录</span>
              <BookOpen size={13} />
            </button>
          </div>
        </header>

        {/* Vertical Camera Track (soft top/bottom fade mask so content never collides with header) */}
        <div className="track-viewport-mask">
          <div ref={trackRef} className="vertical-track">
          {/* SCENE 0: HERO SANCTUM */}
          <section
            id="sanctum"
            className={`scene-slide hero-slide ${activeChapterId === 'sanctum' ? 'is-active' : ''} ${seenChapters.sanctum ? 'is-seen' : ''}`}
          >
            <HeroBaguaOrbitArt />
            <div className="hero-open-content">
              <div className="hero-kicker">
                <Sparkles size={13} />
                <span>{profile.institution} · {profile.location}</span>
              </div>

              <h1 className="hero-name">{profile.name}</h1>
              <div className="hero-cn-subtitle">{profile.chineseTitle}</div>
              <div className="hero-role">{profile.realmTitle}</div>

              <p className="hero-bio">{profile.summary}</p>

              <div className="cta-cluster">
                <a
                  href={profile.resumeUrl}
                  download="Pragyan_Shah_Resume.pdf"
                  className="btn-jade"
                >
                  <Download size={15} />
                  Download Resume
                </a>
                <button
                  type="button"
                  className="btn-gold-outline"
                  onClick={() => jumpToChapter('artifacts')}
                >
                  Explore Projects ↓
                </button>
                <button
                  type="button"
                  className="btn-vermilion"
                  onClick={() => {
                    triggerSurge();
                    wuxiaAudio.arpeggio();
                  }}
                >
                  <Zap size={14} />
                  Channel Qi
                </button>
              </div>
            </div>

            <button
              type="button"
              className="scroll-cue"
              onClick={() => jumpToChapter('lineage')}
            >
              <span>Scroll to Unroll</span>
              <ArrowDown size={15} />
            </button>
          </section>

          {/* SCENE 1: ABOUT & EDUCATION (Open Editorial Layout) */}
          <section
            id="lineage"
            className={`scene-slide ${activeChapterId === 'lineage' ? 'is-active' : ''} ${seenChapters.lineage ? 'is-seen' : ''}`}
          >
            <span className="chapter-watermark" aria-hidden="true">一</span>
            <div className="chapter-label-wrap ink-reveal">
              <div className="chapter-label">
                <span className="chapter-num-seal">一</span>
                <div>
                  <span className="chapter-cn">一 · 履历与学业</span>
                  <h2 className="chapter-title">About &amp; Education</h2>
                </div>
              </div>
              <ChapterMotionCrest variant="lineage" />
            </div>

            <div className="lineage-open-grid ink-reveal">
              <div>
                <p className="open-lead">
                  I take ideas from <em>hardware &amp; schema design</em> to live deployed products.
                </p>
                <dl className="facts-ledger">
                  <div className="facts-ledger-row">
                    <dt>Builds</dt>
                    <dd>React + Three.js 3D studios, PostgreSQL REST APIs, and ESP32 biometric dashboards.</dd>
                  </div>
                  <div className="facts-ledger-row">
                    <dt>Proof</dt>
                    <dd>Live apps on Vercel, Render &amp; Neon alongside real R307S fingerprint hardware.</dd>
                  </div>
                  <div className="facts-ledger-row">
                    <dt>Standing</dt>
                    <dd>BizThon 2026 Top 10 team &amp; Generative AI Mastermind certified.</dd>
                  </div>
                </dl>
              </div>

              <div className="edu-open-card">
                <CloudCorners />
                <div className="honor-card-inner" style={{ position: 'relative', zIndex: 1 }}>
                  <HonorSealBadge char="学" tone="gold" />
                  <div>
                    <span className="honor-kicker">{education.period}</span>
                    <h3 className="honor-title">{education.degree}</h3>
                    <p className="honor-org">{education.school}</p>
                    <p className="honor-desc" style={{ marginBottom: '0.3rem' }}>
                      <strong style={{ color: 'var(--gold-bright)' }}>{education.cpi}</strong>
                    </p>
                    <p className="honor-desc">{education.status}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

        {/* SCENE 2: SWAYING PENDULUM MASTERY SLIPS (4-across hanging cord on desktop) */}
        <section
          id="mastery"
          className={`scene-slide ${activeChapterId === 'mastery' ? 'is-active' : ''} ${seenChapters.mastery ? 'is-seen' : ''}`}
        >
          <span className="chapter-watermark" aria-hidden="true">二</span>
          <div className="chapter-label-wrap ink-reveal">
            <div className="chapter-label">
              <span className="chapter-num-seal">二</span>
              <div>
                <span className="chapter-cn">二 · 功法与技艺 · SWAYS WITH WIND &amp; SCROLL</span>
                <h2 className="chapter-title">Craft &amp; Mastery Slips</h2>
              </div>
            </div>
            <ChapterMotionCrest variant="mastery" />
          </div>

          <div className="slips-stage ink-reveal">
            <div className="slips-cord" aria-hidden="true" />
            <div className="slips-row-4">
              {masteryPillars.map((pillar, idx) => (
                <HangingMasterySlip key={pillar.id} index={idx}>
                  <div className="mastery-head">
                    <div>
                      <span className="mastery-cn">{pillar.cnTitle}</span>
                      <h3 className="mastery-title">{pillar.title}</h3>
                    </div>
                    <span className="realm-level">{pillar.levelPercent}%</span>
                  </div>
                  <p className="mastery-sub">{pillar.subtitle}</p>

                  <div className="qi-bar-track" aria-hidden="true">
                    <div className="qi-bar-fill" style={{ width: `${pillar.levelPercent}%` }} />
                  </div>

                  <p className="slip-desc">{pillar.description}</p>

                  <div className="tech-pills" style={{ marginBottom: 0 }}>
                    {pillar.skills.map((skill) => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => {
                          setSelectedSkill((prev) => (prev === skill ? null : skill));
                          wuxiaAudio.playChime(0.08);
                        }}
                        className={`tech-pill tech-pill-btn ${selectedSkill === skill ? 'is-selected' : ''}`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </HangingMasterySlip>
              ))}
            </div>

            {selectedSkill && (
              <div className="skill-match-banner">
                <div>
                  <div className="medallion-label">Skill Resonance · {selectedSkill}</div>
                  <div className="medallion-value">
                    {matchedProjects.length > 0
                      ? `Applied in ${matchedProjects.map((p) => p.title).join(', ')}`
                      : `Core part of ${profile.name}'s engineering toolkit`}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {matchedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      className="btn-jade btn-sm"
                      onClick={() => setSelectedArtifact(proj)}
                    >
                      Inspect {proj.title}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="btn-gold-outline btn-sm"
                    onClick={() => setSelectedSkill(null)}
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SCENE 3: FORGED ARTIFACTS (3D Wuxia Folding Screen 屏风) */}
        <section
          id="artifacts"
          className={`scene-slide ${activeChapterId === 'artifacts' ? 'is-active' : ''} ${seenChapters.artifacts ? 'is-seen' : ''}`}
        >
          <span className="chapter-watermark" aria-hidden="true">三</span>
          <div className="artifacts-stage-grid ink-reveal">
            <div className="artifacts-side-intro">
              <div className="chapter-label" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                  <span className="chapter-num-seal">三</span>
                  <span className="chapter-cn">三 · 神兵屏风</span>
                </div>
                <h2 className="chapter-title">Forged Artifacts</h2>
                <p className="artifact-summary" style={{ fontSize: '0.86rem', marginBottom: '0.35rem' }}>
                  Mounted on a 3-panel Wuxia lacquer folding screen. Hover any panel or click Inspect for full architecture.
                </p>
                <ChapterMotionCrest variant="artifacts" />
              </div>
            </div>

            <div className="pingfeng-screen" aria-label="Projects Folding Screen">
              {projects.map((project, idx) => {
                const activeTab = cardTabs[project.id] || 'overview';
                const angleClass = idx % 2 === 0 ? 'leaf-tilt-left' : 'leaf-tilt-right';
                return (
                  <div key={project.id} className={`pingfeng-leaf ${angleClass}`}>
                    <div className="pingfeng-hinge" aria-hidden="true" />
                    <DeckleArtifactCard seed={idx} className="pingfeng-sheet">
                      <div className="leaf-top-row">
                        <span className="scope-pill">{project.scope}</span>
                        <span className="artifact-cn-num-sm">{project.cnNumeral}</span>
                      </div>

                      <div className="leaf-glyph-row">
                        <div>
                          <h3 className="artifact-title" style={{ fontSize: '1.16rem' }}>
                            {project.title}
                          </h3>
                          <p className="artifact-subtitle" style={{ fontSize: '0.78rem', marginBottom: '0.45rem' }}>
                            {project.subtitle}
                          </p>
                        </div>
                        <ArtifactMotionGlyph projectId={project.id} />
                      </div>

                      <div className="artifact-tab-row" role="tablist" aria-label={`${project.title} Tabs`}>
                        {['overview', 'architecture'].map((tabKey) => (
                          <button
                            key={tabKey}
                            type="button"
                            role="tab"
                            aria-selected={activeTab === tabKey}
                            className={`artifact-tab-btn ${activeTab === tabKey ? 'is-active' : ''}`}
                            onClick={() => {
                              setCardTabs((prev) => ({ ...prev, [project.id]: tabKey }));
                              wuxiaAudio.playChime(0.07);
                            }}
                          >
                            {tabKey === 'overview' ? 'Overview' : 'Pipeline'}
                          </button>
                        ))}
                      </div>

                      {activeTab === 'overview' ? (
                        <>
                          <p className="leaf-summary">{project.summary}</p>
                          <div className="tech-pills" style={{ marginBottom: '0.65rem' }}>
                            {project.stack.slice(0, 5).map((tech) => (
                              <span key={tech} className="tech-pill">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div className="pipeline-strip" style={{ padding: '0.55rem 0.7rem', marginBottom: '0.65rem' }}>
                          {project.pipeline.map((step) => (
                            <div key={step} className="pipeline-step" style={{ fontSize: '0.7rem' }}>
                              <span className="pipeline-dot" aria-hidden="true" />
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="leaf-actions">
                        <button
                          type="button"
                          className="leaf-link"
                          onClick={() => {
                            setSelectedArtifact(project);
                            wuxiaAudio.playChime(0.09);
                          }}
                        >
                          <ScrollText size={12} />
                          Case Study ↗
                        </button>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="leaf-link"
                        >
                          <Github size={12} />
                          GitHub ↗
                        </a>
                        {project.liveDemo ? (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noreferrer"
                            className="leaf-link leaf-link-live"
                          >
                            <ExternalLink size={12} />
                            Live Demo ↗
                          </a>
                        ) : (
                          <span className="leaf-hw-tag">
                            <Cpu size={12} />
                            ESP32 Rig
                          </span>
                        )}
                      </div>
                    </DeckleArtifactCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

          {/* SCENE 4: IMPERIAL HONORS */}
          <section
            id="honors"
            className={`scene-slide ${activeChapterId === 'honors' ? 'is-active' : ''} ${seenChapters.honors ? 'is-seen' : ''}`}
          >
            <span className="chapter-watermark" aria-hidden="true">四</span>
            <div className="chapter-label-wrap ink-reveal">
              <div className="chapter-label">
                <span className="chapter-num-seal">四</span>
                <div>
                  <span className="chapter-cn">四 · 荣誉御印 · CLICK SEAL TO STAMP</span>
                  <h2 className="chapter-title">Achievements &amp; Certificates</h2>
                </div>
              </div>
              <ChapterMotionCrest variant="honors" />
            </div>

            <div className="artifacts-stack ink-reveal">
              {honorSeals.map((seal, idx) => (
                <DeckleArtifactCard key={seal.id} seed={idx + 10}>
                  <CloudCorners />
                  <div className="honor-card-inner" style={{ position: 'relative', zIndex: 1 }}>
                    <button
                      type="button"
                      className={`honor-seal-btn ${stampedHonor === seal.id ? 'is-stamped' : ''}`}
                      onClick={() => {
                        setStampedHonor(seal.id);
                        triggerSurge();
                        wuxiaAudio.arpeggio();
                        window.setTimeout(() => setStampedHonor(null), 900);
                      }}
                      title="Stamp Imperial Seal"
                      aria-label={`Stamp ${seal.title} Seal`}
                    >
                      <HonorSealBadge char={seal.sealChar} tone={seal.tone} />
                    </button>
                    <div>
                      <span className="honor-kicker">
                        {stampedHonor === seal.id ? '✦ SEAL AUTHENTICATED ✦' : seal.sealLabel}
                      </span>
                      <h3 className="honor-title">{seal.title}</h3>
                      <p className="honor-org">{seal.organization}</p>
                      <p className="honor-desc">{seal.detail}</p>
                    </div>
                  </div>
                </DeckleArtifactCard>
              ))}
            </div>
          </section>

          {/* SCENE 5: STARLIT CONTACT FINALE */}
          <section
            id="summon"
            className={`scene-slide ${activeChapterId === 'summon' ? 'is-active' : ''} ${seenChapters.summon ? 'is-seen' : ''}`}
          >
            <span className="chapter-watermark" aria-hidden="true">五</span>
            <div className="chapter-label-wrap ink-reveal">
              <div className="chapter-label">
                <span className="chapter-num-seal">五</span>
                <div>
                  <span className="chapter-cn">五 · 传书联系</span>
                  <h2 className="chapter-title">Let&apos;s Talk</h2>
                </div>
              </div>
              <ChapterMotionCrest variant="summon" />
            </div>

            <div className="ink-reveal">
              <DeckleArtifactCard seed={21}>
                <CloudCorners />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <p className="artifact-summary" style={{ marginBottom: '1rem' }}>
                    Open for internships, full-stack &amp; 3D web builds, or embedded ESP32 prototyping.
                  </p>

                  <div className="contact-row">
                    <div>
                      <div className="medallion-label">Direct Email</div>
                      <div className="medallion-value">{profile.email}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                      <button type="button" className="btn-gold-outline btn-sm" onClick={handleCopyEmail}>
                        {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                        {copiedEmail ? 'Copied!' : 'Copy'}
                      </button>
                      <a href={`mailto:${profile.email}`} className="btn-jade btn-sm">
                        <Mail size={14} />
                        Email Now
                      </a>
                    </div>
                  </div>

                  <div className="contact-row">
                    <div>
                      <div className="medallion-label">GitHub Forge</div>
                      <div className="medallion-value">github.com/pragyanshah</div>
                    </div>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="btn-gold-outline btn-sm">
                      <Github size={14} />
                      Open GitHub
                    </a>
                  </div>

                  <div className="contact-row">
                    <div>
                      <div className="medallion-label">LinkedIn Profile</div>
                      <div className="medallion-value">linkedin.com/in/red-crimson-9aab74419</div>
                    </div>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-gold-outline btn-sm">
                      <Linkedin size={14} />
                      Open LinkedIn
                    </a>
                  </div>

                  <div className="contact-row">
                    <div>
                      <div className="medallion-label">Resume Scroll (PDF)</div>
                      <div className="medallion-value">Pragyan_Shah_Resume.pdf</div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                      <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-gold-outline btn-sm">
                        <ExternalLink size={14} />
                        View PDF
                      </a>
                      <a
                        href={profile.resumeUrl}
                        download="Pragyan_Shah_Resume.pdf"
                        className="btn-vermilion btn-sm"
                      >
                        <Download size={14} />
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              </DeckleArtifactCard>

              <p className="scene-footer-note">
                © 2026 {profile.name} · Guochao Wuxia Ink &amp; Jade · Scroll or click anywhere
              </p>
            </div>
          </section>
        </div>
        </div>

        {/* Bottom-Right Vertical Slide Stepper */}
        <nav className="slide-stepper" aria-label="Vertical Slide Stepper">
          <button
            type="button"
            className="stepper-arrow"
            onClick={() => stepChapter(-1)}
            aria-label="Previous scene"
          >
            <ChevronUp size={14} />
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`stepper-dot ${activeChapterId === ch.id ? 'is-active' : ''}`}
              onClick={() => jumpToChapter(ch.id)}
              aria-label={`Jump to ${ch.title}`}
              title={`${ch.cn} · ${ch.title}`}
            />
          ))}
          <button
            type="button"
            className="stepper-arrow"
            onClick={() => stepChapter(1)}
            aria-label="Next scene"
          >
            <ChevronDown size={14} />
          </button>
        </nav>

        {/* Bottom-Left Interactive Q&A Guide */}
        <AskScrollWidget onJumpToScene={jumpToChapter} />
      </div>

      <MouseClickEffect onQiPulse={triggerSurge} />

      <IndexPopDrawer
        open={indexOpen}
        chapters={CHAPTERS}
        activeChapterId={activeChapterId}
        onSelectChapter={jumpToChapter}
        onClose={() => setIndexOpen(false)}
      />

      <ArtifactModal
        project={selectedArtifact}
        onClose={() => setSelectedArtifact(null)}
      />
    </div>
  );
}
