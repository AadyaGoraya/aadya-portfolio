import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Maximize2,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EXPERIENCE,
  HERO_STICKERS,
  PROFILE,
  PROJECTS,
  SKILLS,
} from './data/portfolioData';
import DraggableSticker from './components/DraggableSticker';
import Lightbox from './components/Lightbox';

export default function App() {
  const [stickerOrder, setStickerOrder] = useState(() => HERO_STICKERS.map((s) => s.id));
  const [resetKey, setResetKey] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [onDarkBand, setOnDarkBand] = useState(false);

  // Contact quick-note state (opens real mailto draft + copy fallback — no fake backend)
  const [note, setNote] = useState({ name: '', email: '', message: '' });
  const [noteStatus, setNoteStatus] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      }
      observer.observe(el);
    });

    const contactEl = document.getElementById('contact');
    const handleScroll = () => {
      if (!contactEl) return;
      const rect = contactEl.getBoundingClientRect();
      setOnDarkBand(rect.top < 72);
    };
    const contactObserver = new IntersectionObserver(
      () => handleScroll(),
      { threshold: [0, 0.05, 0.2, 0.5, 1] }
    );
    if (contactEl) contactObserver.observe(contactEl);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      contactObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const bringToFront = (id) => {
    setStickerOrder((prev) => [...prev.filter((item) => item !== id), id]);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.prompt('Copy email address:', PROFILE.email);
    }
  };

  const buildMessageBody = () => {
    const lines = [
      `Hi Aadya,`,
      '',
      note.message.trim() || '(Say hi!)',
      '',
      `— ${note.name.trim() || 'Someone from your portfolio'}${note.email.trim() ? ` (${note.email.trim()})` : ''}`,
    ];
    return lines.join('\n');
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio note from ${note.name.trim() || 'a visitor'}`
    );
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setNoteStatus('Opening your mail app with the draft ready — or click Copy Note below.');
  };

  const handleCopyNote = async () => {
    try {
      await navigator.clipboard.writeText(buildMessageBody());
      setNoteStatus('Message copied! Paste it into any email or DM.');
    } catch {
      setNoteStatus('Could not copy automatically — please copy your text directly.');
    }
  };

  return (
    <div className="site-shell">
      <div className="paper-grain" aria-hidden="true" />

      {/* Minimal fixed corner chrome */}
      <nav className={`corner-nav ${onDarkBand ? 'is-on-dark' : ''}`} aria-label="Primary navigation">
        <a href="#top" className="corner-brand">
          <span className="corner-name">{PROFILE.name}</span>
          <span className="corner-sub">{PROFILE.roleLine}</span>
        </a>

        <div className="corner-pill">
          <a href="#about" className="corner-link">About</a>
          <a href="#work" className="corner-link">Work</a>
          <a href="#contact" className="corner-link">Contact</a>
          <span className="corner-divider" aria-hidden="true" />
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="corner-icon"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github size={15} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="corner-icon"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="corner-icon"
            aria-label="Resume PDF"
            title="Open Resume PDF"
          >
            <Download size={15} />
          </a>
        </div>
      </nav>

      {/* =========================================
          HERO
          ========================================= */}
      <header id="top" className="hero">
        <span className="edge-rail edge-rail-left">BENGALURU · CLASS OF 2029</span>
        <span className="edge-rail edge-rail-right">SCROLL TO EXPLORE ↓</span>

        <div className="hero-avatar-wrap">
          <img
            src="/assets/aadya-avatar.png"
            alt="Stylized 3D clay portrait of Aadya Singh"
            className="hero-avatar"
          />
        </div>

        <div className="hero-scrim" aria-hidden="true" />

        {/* Interactive sticker layer */}
        <div className="sticker-layer" aria-label="Interactive decorative stickers">
          {HERO_STICKERS.map((sticker) => {
            const zIndex = 16 + stickerOrder.indexOf(sticker.id);
            return (
              <DraggableSticker
                key={sticker.id}
                sticker={sticker}
                resetKey={resetKey}
                zIndex={zIndex}
                onBringToFront={bringToFront}
              />
            );
          })}
        </div>

        <div className="hero-copy">
          <h1 className="hero-title">About {PROFILE.firstName}</h1>
          <p className="hero-tagline">{PROFILE.tagline}</p>
          <div className="hero-actions">
            <a href="#work" className="hero-btn hero-btn-primary">
              Selected Work <ArrowDown size={15} />
            </a>
            <a href="#contact" className="hero-btn hero-btn-ghost">
              How to Reach Me
            </a>
          </div>
        </div>

        <div className="sticker-hint">
          <span>drag the stickers</span>
          <button
            type="button"
            className="sticker-reset-btn"
            onClick={() => setResetKey((k) => k + 1)}
            title="Reset sticker positions"
          >
            <RotateCcw size={9} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 3 }} />
            reset
          </button>
        </div>
      </header>

      {/* =========================================
          ABOUT & CURRENTLY
          ========================================= */}
      <section id="about" className="band band-ivory">
        <div className="container">
          <div className="about-grid">
            <div className="reveal">
              <span className="mono-label">01 · A little context</span>
              <h2 className="section-heading">
                Building things, asking questions, <em>figuring it out as I go.</em>
              </h2>
              <div className="about-body">
                <p>
                  I’m Aadya — a second-year Computer Science student at{' '}
                  <strong>Scaler School of Technology</strong> and <strong>BITS Pilani</strong>,
                  based in Bengaluru.
                </p>
                <p>
                  I like taking an idea that probably started as a random thought and seeing how far
                  I can actually take it. Lately, that’s meant experimenting with code, building
                  projects, breaking things (occasionally on purpose), and figuring out how to make
                  technology a little more useful and a lot more interesting.
                </p>
                <p>
                  Outside college, I’m usually juggling a few things: working as a peer{' '}
                  <strong>Emotional Responder</strong>, working with teams behind college fests, or
                  finding something new to get unnecessarily invested in. I’ve led a{' '}
                  <strong>55-member</strong> operations team for Yugaantar’26, our college cultural
                  and tech fest, and helped organise speaker logistics at{' '}
                  <strong>GDG DevFest Bengaluru</strong>.
                </p>
                <p>
                  I don’t have everything figured out yet, and honestly,{' '}
                  <span className="accent-italic">that’s half the fun.</span> I’m here to learn,
                  meet interesting people, try things I’m probably underqualified for, and build
                  things worth talking about.
                </p>
              </div>
            </div>

            <aside className="field-note reveal" aria-label="Quick personal notes">
              <span className="mono-label">Field Notes · Now</span>
              <div className="field-note-list">
                <div className="field-note-row">
                  <span className="field-note-key">Studying</span>
                  <span className="field-note-val">
                    Computer Science, Bengaluru <span style={{ whiteSpace: 'nowrap' }}>(2025–2029)</span>
                  </span>
                </div>
                <div className="field-note-row">
                  <span className="field-note-key">Currently</span>
                  <span className="field-note-val">
                    Somewhere between a reading slump and a fictional universe.
                  </span>
                </div>
                <div className="field-note-row">
                  <span className="field-note-key">On Loop</span>
                  <span className="field-note-val">
                    The Neighbourhood or Gracie Abrams. No in-between.
                  </span>
                </div>
                <div className="field-note-row">
                  <span className="field-note-key">Outside Code</span>
                  <span className="field-note-val">Tennis, debate judging &amp; peer support.</span>
                </div>
                <div className="field-note-row">
                  <span className="field-note-key">Open To</span>
                  <span className="field-note-val">
                    Good people, interesting projects, internships &amp; unexpected rabbit holes.
                  </span>
                </div>
              </div>
              <div className="field-note-mini-stickers">
                <img src="/assets/stickers/music-therapy.png" alt="Music is therapy" className="mini-sticker" />
                <img src="/assets/stickers/div-a.png" alt="<div>a" className="mini-sticker" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =========================================
          SELECTED WORK (3 Featured Projects + Live Screenshots)
          ========================================= */}
      <section id="work" className="band band-sage">
        <div className="container">
          <div className="work-header reveal">
            <div>
              <span className="mono-label">02 · Selected work</span>
              <h2 className="section-heading">
                Five things I’ve <em>built &amp; shipped.</em>
              </h2>
            </div>
            <p className="section-intro" style={{ marginTop: 0 }}>
              Live screenshots straight from production plus the pilot findings plot — click any
              preview to inspect it full-size.
            </p>
          </div>

          <div className="projects-stack">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className={`project-spread reveal ${idx % 2 === 1 ? 'is-reversed' : ''}`}
              >
                <div className="project-media-col">
                  <button
                    type="button"
                    className="media-frame"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Inspect ${project.title} screenshot`}
                  >
                    <div className="browser-chrome">
                      <div className="browser-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="browser-url">{project.imageLabel}</span>
                      <span className="browser-zoom">
                        <Maximize2 size={11} /> expand
                      </span>
                    </div>
                    <div className={`media-img-wrap ${project.isWebFrame ? '' : 'chart-img-wrap'}`}>
                      <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    </div>
                  </button>
                </div>

                <div className="project-info-col">
                  <div className="project-index-line">
                    <span className="mono-label">{project.index} / {String(PROJECTS.length).padStart(2, '0')}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-summary">{project.summary}</p>

                  <div className="project-stats">
                    {project.stats.map((st) => (
                      <div key={st.label}>
                        <div className="stat-value">{st.value}</div>
                        <div className="stat-label">{st.label}</div>
                      </div>
                    ))}
                  </div>

                  <ul className="project-bullets">
                    {project.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>

                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.footnote && <p className="project-footnote">{project.footnote}</p>}

                  <div className="project-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="pill-link pill-link-dark"
                      >
                        Visit Live <ArrowUpRight size={14} />
                      </a>
                    )}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`pill-link ${project.liveUrl ? '' : 'pill-link-dark'}`}
                    >
                      {project.repoLabel} <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          EXPERIENCE, SKILLS & ACHIEVEMENTS
          ========================================= */}
      <section id="experience" className="band band-ivory">
        <div className="container">
          <div className="reveal">
            <span className="mono-label">03 · Experience &amp; leadership</span>
            <h2 className="section-heading">
              Rooms I’ve <em>helped hold together.</em>
            </h2>
          </div>

          <div className="ledger reveal">
            {EXPERIENCE.map((item) => (
              <div key={`${item.org}-${item.period}`} className="ledger-row">
                <span className="ledger-period">{item.period}</span>
                <div>
                  <div className="ledger-role">{item.role}</div>
                  <div className="ledger-org">{item.org}</div>
                </div>
                <p className="ledger-detail">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="lower-grid reveal">
            <div>
              <h3 className="sub-heading">Technical Toolkit</h3>
              <div>
                {SKILLS.map((sk) => (
                  <div key={sk.label} className="skill-row">
                    <span className="skill-key">{sk.label}</span>
                    <span className="skill-val">{sk.items}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="sub-heading">Achievements</h3>
              <ul className="clean-list">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach}>{ach}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          CONTACT / HOW TO REACH ME
          ========================================= */}
      <footer id="contact" className="band band-moss">
        <div className="container">
          <div className="contact-grid">
            <div className="reveal">
              <span className="mono-label">04 · How to reach me</span>
              <h2 className="contact-title">
                Say hi, let’s <em>build something.</em>
              </h2>
              <p className="contact-copy">
                Whether it’s an internship, a project worth building, a question about my LLM eval
                pipeline, or a fictional world I should disappear into next — my inbox is open.
              </p>

              <div className="reach-links">
                <div className="reach-row">
                  <div className="reach-meta">
                    <span className="reach-key">Email</span>
                    <a href={`mailto:${PROFILE.email}`} className="reach-val">
                      {PROFILE.email}
                    </a>
                  </div>
                  <div className="reach-actions">
                    <button
                      type="button"
                      className={`ghost-chip ${copiedEmail ? 'is-copied' : ''}`}
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                    <a href={`mailto:${PROFILE.email}`} className="ghost-chip">
                      <Mail size={12} /> Mail
                    </a>
                  </div>
                </div>

                <div className="reach-row">
                  <div className="reach-meta">
                    <span className="reach-key">GitHub</span>
                    <span className="reach-val">github.com/AadyaGoraya</span>
                  </div>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" className="ghost-chip">
                    Open <ArrowUpRight size={12} />
                  </a>
                </div>

                <div className="reach-row">
                  <div className="reach-meta">
                    <span className="reach-key">LinkedIn</span>
                    <span className="reach-val">in/aadya-goraya-7ab718389</span>
                  </div>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="ghost-chip">
                    Connect <ArrowUpRight size={12} />
                  </a>
                </div>

                <div className="reach-row">
                  <div className="reach-meta">
                    <span className="reach-key">Phone</span>
                    <a href={PROFILE.phoneHref} className="reach-val">
                      {PROFILE.phone}
                    </a>
                  </div>
                  <a href={PROFILE.phoneHref} className="ghost-chip">
                    Call <ArrowUpRight size={12} />
                  </a>
                </div>

                <div className="reach-row">
                  <div className="reach-meta">
                    <span className="reach-key">Resume</span>
                    <span className="reach-val">Aadya_Singh_Resume.pdf</span>
                  </div>
                  <a
                    href={PROFILE.resumePdf}
                    target="_blank"
                    rel="noreferrer"
                    className="ghost-chip"
                  >
                    <Download size={12} /> View / PDF
                  </a>
                </div>
              </div>
            </div>

            <div className="note-card reveal">
              <div className="note-card-head">
                <h3 className="note-card-title">Leave a quick note</h3>
              </div>
              <form className="note-form" onSubmit={handleNoteSubmit}>
                <div className="field">
                  <label htmlFor="note-name">Your name</label>
                  <input
                    id="note-name"
                    type="text"
                    placeholder="Alex"
                    value={note.name}
                    onChange={(e) => setNote((n) => ({ ...n, name: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="note-email">Your email (optional)</label>
                  <input
                    id="note-email"
                    type="email"
                    placeholder="you@example.com"
                    value={note.email}
                    onChange={(e) => setNote((n) => ({ ...n, email: e.target.value }))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="note-message">What’s on your mind?</label>
                  <textarea
                    id="note-message"
                    placeholder="Tell me about the role, project, or book recommendation..."
                    required
                    value={note.message}
                    onChange={(e) => setNote((n) => ({ ...n, message: e.target.value }))}
                  />
                </div>
                <div className="note-actions">
                  <button type="submit" className="note-submit">
                    <Send size={14} /> Open in Mail App
                  </button>
                  <button type="button" className="ghost-chip" onClick={handleCopyNote}>
                    <Copy size={12} /> Copy Note
                  </button>
                </div>
                <div className="note-status" role="status" aria-live="polite">
                  {noteStatus}
                </div>
              </form>
            </div>
          </div>

          <div className="footer-bar">
            <span>© 2026 {PROFILE.name} · {PROFILE.location}</span>
            <div className="footer-stickers">
              <img src="/assets/stickers/for-the-plot.png" alt="do it for the plot" />
            </div>
          </div>
        </div>
      </footer>

      <Lightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
