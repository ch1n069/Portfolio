import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "./Icon";
import ToolIcon from "./ToolIcon";
import portrait from "../assets/img/portrait.jpg";
import {
  profile,
  welcome,
  about,
  sections,
  stats,
  featured,
  earlier,
  experience,
  education,
  process,
  services,
  tools,
  testimonials,
  ticker,
} from "../content";
import { useScrolledPast, monthLabel, durationLabel } from "../hooks";

const SectionHead = ({ title, intro, center }) => (
  <div className={`section-head ${center ? "section-head--center" : ""}`} data-reveal>
    <h2 className="section-title">{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
  </div>
);

/* ================= Welcome hero ================= */
export const Hero = () => {
  const [phase, setPhase] = useState("welcome");
  const timer = useRef(null);
  const start = useCallback(() => {
    setPhase("welcome");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPhase("intro"), 2800);
  }, []);
  useEffect(() => {
    start();
    return () => clearTimeout(timer.current);
  }, [start]);

  const letters = welcome.greeting.split("");

  return (
    <section className={`hero hero--${phase}`} id="top" aria-label="Welcome">
      <div className="hero__deco hero__deco--term" aria-hidden="true">
        <span className="term__dots">
          <i />
          <i />
          <i />
        </span>
        <code>
          <b>$</b> npm run build
          <br />
          <em>✓ compiled</em> in 4.2s
        </code>
      </div>
      <div className="hero__deco hero__deco--chip" aria-hidden="true">
        <code>{'{ "status": "ok" }'}</code>
      </div>

      <div className="hero__inner container">
        <div className="hero__welcome">
          <div aria-hidden="true">
            <p className="hero__greeting">
              {letters.map((l, i) => (
                <span key={i} style={{ "--i": i }}>
                  {l === " " ? "\u00a0" : l}
                </span>
              ))}
              <span className="caret" />
            </p>
            <p className="hero__sub">{welcome.subtitle}</p>
          </div>
          <button
            className="link-btn hero__skip"
            onClick={() => setPhase("intro")}
            tabIndex={phase === "welcome" ? 0 : -1}
          >
            Skip intro
          </button>
        </div>

        {/* Always readable by screen readers; only the visual swap is animated. */}
        <div className="hero__intro">
          <h1 className="hero__title">
            <strong>{welcome.lead}</strong> {welcome.rest}
          </h1>
          <button className="link-btn hero__back" onClick={start} tabIndex={phase === "intro" ? 0 : -1}>
            <Icon name="arrowUp" size={14} /> Back to the welcome
          </button>
        </div>
      </div>
      <a href="#about" className="hero__scroll" aria-label="Scroll to About me">
        <span />
      </a>
    </section>
  );
};

/* ================= On this page ================= */
export const OnThisPage = ({ active }) => (
  <nav className={`toc ${active ? "toc--visible" : ""}`} aria-label="On this page">
    <p className="toc__title">On this page</p>
    <ol>
      {sections.map((s, i) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className={active === s.id ? "is-active" : ""} aria-current={active === s.id ? "true" : undefined}>
            <span className="toc__num">{String(i + 1).padStart(2, "0")}</span>
            {s.label}
          </a>
        </li>
      ))}
    </ol>
  </nav>
);

/* ================= About ================= */
export const About = () => (
  <section className="section about" id="about">
    <div className="container about__grid">
      <div className="about__photo" data-reveal>
        <div className="about__ring">
          <img src={portrait} alt={`Portrait of ${profile.name}`} width="900" height="900" />
        </div>
        <span className="about__badge">
          <Icon name="code" size={18} /> Full-stack
        </span>
      </div>

      <div className="about__text" data-reveal>
        <h2 className="section-title">About me</h2>
        <p className="lede">{about.lede}</p>
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}>
              <span className="stats__value">{s.value}</span>
              <span className="stats__label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

/* ================= Work ================= */
const QueueArt = () => (
  <svg viewBox="0 0 360 220" className="art" role="img" aria-label="Diagram: payments flow from producers through Redis queues to workers">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 10 5 0 10z" fill="#7a1e33" />
      </marker>
    </defs>
    {[40, 110, 180].map((y, i) => (
      <g key={y}>
        <rect x="14" y={y - 18} width="78" height="36" rx="9" fill="#fff" stroke="#e5cdd3" />
        <text x="53" y={y + 5} textAnchor="middle" className="art__t">API {i + 1}</text>
        <path d={`M92 ${y} C120 ${y} 120 110 142 110`} fill="none" stroke="#c2502e" strokeWidth="2" markerEnd="url(#arr)" />
      </g>
    ))}
    <rect x="146" y="70" width="88" height="80" rx="12" fill="#7a1e33" />
    <text x="190" y="98" textAnchor="middle" className="art__t art__t--light">Redis</text>
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={160 + i * 16} y="110" width="12" height="22" rx="3" fill="#f7d9b8" className="art__job" style={{ animationDelay: `${i * 0.3}s` }} />
    ))}
    {[40, 110, 180].map((y, i) => (
      <g key={y}>
        <path d={`M234 110 C256 110 256 ${y} 276 ${y}`} fill="none" stroke="#c2502e" strokeWidth="2" markerEnd="url(#arr)" />
        <rect x="280" y={y - 18} width="68" height="36" rx="9" fill="#fff" stroke="#e5cdd3" />
        <text x="314" y={y + 5} textAnchor="middle" className="art__t">worker</text>
      </g>
    ))}
  </svg>
);

const ChatArt = () => (
  <div className="chat-art" aria-hidden="true">
    <div className="chat-art__msg chat-art__msg--user">Men's T-shirt, knitted, 100% cotton</div>
    <div className="chat-art__msg chat-art__msg--ai">
      <span className="chat-art__code">HS 6109.10</span>
      T-shirts, knitted or crocheted, of cotton.
      <span className="chat-art__why">Matched on: knitted · cotton · garment</span>
    </div>
    <div className="chat-art__review">
      <Icon name="users" size={14} /> Awaiting broker review
    </div>
  </div>
);

export const Work = () => (
  <section className="section" id="work">
    <div className="container">
      <SectionHead
        title="Selected work"
        intro="Recent builds, from the architecture to the last detail. Client work for Brunt Work, SIEC and Bring Back Australia is under Where I've worked."
      />
      <div className="work__grid">
        {featured.map((p) => (
          <article className="card work__card" key={p.slug} data-reveal>
            <div className="work__media" style={{ background: p.tint }}>
              {p.kind === "queue" ? <QueueArt /> : <ChatArt />}
            </div>
            <div className="work__body">
              <p className="mono-label">{p.tag}</p>
              <h3 className="work__title">{p.title}</h3>
              <p className="card__text">{p.desc}</p>
              <ul className="chips chips--small">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="work__foot">
                <span className="mono-label">{p.dates}</span>
                <span className="work__links">
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noreferrer">
                      <Icon name="github" size={15} /> Code
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      Live <Icon name="external" size={14} />
                    </a>
                  )}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="subhead" data-reveal>
        Earlier projects
      </h3>
      <div className="earlier__grid">
        {earlier.map((p) => (
          <article className="earlier" key={p.title} data-reveal>
            <div className="earlier__img">
              <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
            </div>
            <div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ================= Experience ================= */
const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export const Experience = () => (
  <section className="section" id="experience">
    <div className="container">
      <SectionHead
        title="Where I've worked"
        intro="Five roles across fintech, education and SaaS, all remote, with teams from Miami to Melbourne."
      />
      <ol className="xp">
        {experience.map((e) => (
          <li className="xp__item" key={e.role + e.start} data-reveal>
            <span className="xp__node" aria-hidden="true">
              <Icon name="code" size={16} />
            </span>
            <div className="xp__when">
              <span className="mono-label xp__dates">
                {monthLabel(e.start)} to {monthLabel(e.end)}
              </span>
              <span className="xp__len">{durationLabel(e.start, e.end)}</span>
            </div>
            <div className="xp__who">
              <span className="xp__logo" aria-hidden="true">
                {initials(e.company)}
              </span>
              <h3 className="xp__role">{e.role}</h3>
              <p className="xp__company">
                <strong>{e.company}</strong> · {e.type}
              </p>
            </div>
            <div className="xp__what">
              <ul className="xp__points">
                {e.points.map((pt) => (
                  <li key={pt.slice(0, 24)}>{pt}</li>
                ))}
              </ul>
              {e.tech && (
                <ul className="chips chips--small">
                  {e.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="subhead" data-reveal>
        Education
      </h3>
      <ul className="edu">
        {education.map((e) => (
          <li key={e.title} className="card edu__item" data-reveal>
            <span className="mono-label">{e.dates}</span>
            <h4>{e.title}</h4>
            <p>{e.school}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ================= Process (winding path) ================= */
const useProcessPath = (wrapRef) => {
  const [d, setD] = useState("");
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    const draw = () => {
      const wr = wrap.getBoundingClientRect();
      const pts = [...wrap.querySelectorAll(".process__node")].map((n) => {
        const r = n.getBoundingClientRect();
        return { x: r.left - wr.left + r.width / 2, y: r.top - wr.top + r.height / 2 };
      });
      setBox({ w: wr.width, h: wr.height });
      if (pts.length < 5) return;
      const oneCol = Math.abs(pts[0].x - pts[1].x) < 4;
      if (oneCol) {
        setD(`M${pts[0].x} ${pts[0].y} V${pts[4].y}`);
        return;
      }
      const [a, , c, dd, e] = pts;
      const rx = wr.width - 6;
      const rad = Math.min(40, (dd.y - c.y) / 2);
      setD(
        `M${a.x} ${a.y} H${rx - rad} Q${rx} ${a.y} ${rx} ${a.y + rad} V${dd.y - rad} Q${rx} ${dd.y} ${rx - rad} ${dd.y} H${e.x}`
      );
    };
    draw();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", draw);
      return () => window.removeEventListener("resize", draw);
    }
    const ro = new ResizeObserver(draw);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [wrapRef]);
  return { d, box };
};

export const Process = ({ onA11y }) => {
  const wrapRef = useRef(null);
  const { d, box } = useProcessPath(wrapRef);
  return (
    <section className="section process" id="process">
      <div className="container">
        <SectionHead
          title="How I work"
          intro="The same habit runs through every job on my CV: find out why it broke, fix it properly, and make sure it can't fail silently again."
        />
        <div className="process__wrap" ref={wrapRef}>
          {d && (
            <svg className="process__path" width={box.w} height={box.h} aria-hidden="true">
              <path d={d} className="process__track" />
              <path d={d} className="process__flow" />
            </svg>
          )}
          <ol className="process__steps">
            {process.map((s, i) => (
              <li className={`process__step process__step--${i + 1}`} key={s.title} data-reveal>
                <span className="process__node">
                  <Icon name={s.icon} size={22} />
                  <span className="process__num">{i + 1}</span>
                </span>
                <div className="card process__card">
                  <h3 className="card__title">{s.title}</h3>
                  <p className="card__text">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="band" data-reveal>
          <span className="band__icon">
            <Icon name="access" size={28} />
          </span>
          <div className="band__text">
            <h3>Built so everyone can use it</h3>
            <p>
              Good software works however people see, hear or move, on whatever device or connection they
              have. This site follows the same rule.
            </p>
            <button className="band__btn" onClick={onA11y}>
              Try the accessibility settings on this site
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= Services ================= */
export const Services = () => (
  <section className="section" id="services">
    <div className="container">
      <SectionHead title="Services" intro="Where I fit in a team, from the first API design to the shipped screen." />
      <div className="services__grid">
        {services.map((s, i) => (
          <article className="card service" key={s.title} data-reveal>
            <div className="service__top">
              <span className="service__icon">
                <Icon name={s.icon} size={20} />
              </span>
              <span className="mono-label">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="card__title">{s.title}</h3>
            <p className="card__text">{s.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const Ticker = () => {
  const row = ticker.map((t) => (
    <React.Fragment key={t}>
      <span>{t}</span>
      <span className="ticker__sep">{"{ }"}</span>
    </React.Fragment>
  ));
  return (
    <div className="ticker">
      <p className="sr-only">{ticker.join(", ")}</p>
      <div className="ticker__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
};

/* ================= Tools ================= */
export const Tools = () => (
  <section className="section" id="tools">
    <div className="container">
      <SectionHead title="Tools" intro="What I use every week, from the interface down to the infrastructure." />
      <div className="tools__grid">
        {tools.map((g) => (
          <div className={`card tools__group tools__group--${g.items.length > 6 ? "wide" : "narrow"}`} key={g.group} data-reveal>
            <h3 className="tools__title">{g.group}</h3>
            <p className="card__text">{g.note}</p>
            <ul className="tools__list">
              {g.items.map(([label, icon]) => (
                <li className="tool" key={label}>
                  <ToolIcon name={icon} label={label} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ================= Testimonials (shown once real quotes are added) ================= */
export const Testimonials = () => {
  const [i, setI] = useState(0);
  if (!testimonials.length) return null;
  const n = testimonials.length;
  const t = testimonials[i];
  const go = (k) => setI((i + k + n) % n);
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <SectionHead title="Testimonials" intro="Kind words from people I've built with." center />
        <div
          className="quotes"
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
          }}
        >
          {n > 1 && (
            <button className="icon-btn quotes__nav" onClick={() => go(-1)} aria-label="Previous testimonial">
              <Icon name="chevronLeft" size={18} />
            </button>
          )}
          <div className="quotes__stack">
            <figure className="card quote" key={i} aria-live="polite">
              <figcaption className="quote__who">
                <span className="quote__avatar" aria-hidden="true">
                  {initials(t.name)}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </figcaption>
              <span className="quote__mark" aria-hidden="true">
                “
              </span>
              <blockquote>{t.quote}</blockquote>
            </figure>
          </div>
          {n > 1 && (
            <button className="icon-btn quotes__nav" onClick={() => go(1)} aria-label="Next testimonial">
              <Icon name="chevronRight" size={18} />
            </button>
          )}
        </div>
        {n > 1 && (
          <div className="quotes__dots">
            {testimonials.map((q, k) => (
              <button
                key={q.name}
                className={k === i ? "is-on" : ""}
                aria-label={`Show testimonial from ${q.name}`}
                aria-current={k === i}
                onClick={() => setI(k)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* ================= Contact footer ================= */
export const Contact = ({ onMessage }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <footer className="contact" id="contact">
      <span className="contact__glyph contact__glyph--a" aria-hidden="true">{"{ }"}</span>
      <span className="contact__glyph contact__glyph--b" aria-hidden="true">&lt;/&gt;</span>
      <span className="contact__glyph contact__glyph--c" aria-hidden="true">( )</span>

      <div className="container contact__inner">
        <h2 className="contact__title">Got a gig? Let's talk.</h2>
        <p className="contact__intro">
          Hiring a full-stack engineer, or need a product built properly? I'd love to hear from you.
        </p>
        <div className="contact__actions">
          <button className="pill" onClick={onMessage}>
            Send a message <Icon name="arrowRight" size={16} />
          </button>
          <button className="pill pill--solid" onClick={copy} aria-live="polite">
            {copied ? "Email copied" : "Copy email"} <Icon name={copied ? "check" : "copy"} size={16} />
          </button>
          <a href={profile.linkedin} className="pill" target="_blank" rel="noreferrer">
            LinkedIn <Icon name="arrowRight" size={16} />
          </a>
          <a href={profile.github} className="pill" target="_blank" rel="noreferrer">
            GitHub <Icon name="arrowRight" size={16} />
          </a>
        </div>
        <p className="contact__email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a> · {profile.phone}
        </p>
        <p className="contact__meta">
          {profile.name}, {profile.role}. {profile.location}, {profile.country}, open to remote work ({profile.availability}).
        </p>
        <p className="contact__copy">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

/* ================= Back to top ================= */
const pastFirstScreen = () => window.innerHeight * 0.8;

export const BackToTop = () => {
  const visible = useScrolledPast(pastFirstScreen);
  return (
    <a
      href="#top"
      className={`to-top ${visible ? "to-top--visible" : ""}`}
      tabIndex={visible ? 0 : -1}
    >
      <span className="to-top__label">Back to top</span>
      <span className="to-top__btn" aria-hidden="true">
        <Icon name="arrowUp" size={18} />
      </span>
    </a>
  );
};
