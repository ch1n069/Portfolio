import React, { useMemo } from "react";
import Icon from "./Icon";
import portrait from "../assets/img/portrait.jpg";
import {
  profile,
  sections,
  stats,
  projects,
  experience,
  education,
  process,
  services,
  stack,
  ticker,
} from "../content";
import { useActiveSection, useScrolledPast } from "../hooks";

const SectionHead = ({ title, intro, center }) => (
  <div className={`section-head ${center ? "section-head--center" : ""}`} data-reveal>
    <h2 className="section-title">{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
  </div>
);

export const Hero = () => (
  <section className="hero" id="top">
    <div className="hero__inner container">
      <h1 className="hero__title">
        <strong>
          I'm {profile.name}, a {profile.role} from {profile.location}.
        </strong>{" "}
        I design and build web and mobile products end to end, from the database and API to the
        screen people use.
      </h1>
      <div className="hero__actions">
        <a href="#work" className="pill pill--solid">
          See my work <Icon name="arrowDown" size={16} />
        </a>
        <a href="#contact" className="pill">
          Say hello <Icon name="arrowRight" size={16} />
        </a>
      </div>
    </div>
  </section>
);

export const OnThisPage = () => {
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const active = useActiveSection(ids);
  return (
    <nav className={`toc ${active ? "toc--visible" : ""}`} aria-label="On this page">
      <p className="toc__title">On this page</p>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={active === s.id ? "is-active" : ""}>
              <span className="toc__num">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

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
        <p className="lede">
          I'm an engineer who thinks like a designer. I understand the problem first, then build
          the whole thing, so what ships actually works for the people using it.
        </p>
        <p>
          As a full-stack developer I have a track record of adapting to the latest industry
          trends to deliver innovative software. My software development certification, together
          with industry experience, lets me take on complex projects with precision and creativity.
        </p>
        <p>
          I bring an analytical, strategic way of solving problems and clear communication to
          every project, and I keep looking for better ways to tackle hard technical challenges.
        </p>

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

export const Work = () => (
  <section className="section" id="work">
    <div className="container">
      <SectionHead
        title="Selected work"
        intro="Products I've taken from idea and design through to a working app."
      />
      <div className="work__grid">
        {projects.map((p) => (
          <article className="card work__card" key={p.title} data-reveal>
            <div className="work__media" style={{ background: p.tint }}>
              <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
            </div>
            <div className="work__body">
              <p className="mono-label">{p.tag}</p>
              <h3 className="card__title">{p.title}</h3>
              <p className="card__text">{p.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const TimelineItem = ({ dates, current, title, sub, meta }) => (
  <li className={`timeline__item ${current ? "is-current" : ""}`} data-reveal>
    <span className="timeline__node" aria-hidden="true" />
    <div className="timeline__when">
      <span className="mono-label">{dates}</span>
      {current && <span className="now">Now</span>}
    </div>
    <div className="timeline__what">
      <h3 className="timeline__role">{title}</h3>
      <p className="timeline__company">
        <strong>{sub}</strong>
        {meta && <span> · {meta}</span>}
      </p>
    </div>
  </li>
);

export const Experience = () => (
  <section className="section" id="experience">
    <div className="container">
      <SectionHead
        title="Where I've worked"
        intro="Engineering roles across remote product teams, plus the learning that got me here."
      />
      <ol className="timeline">
        {experience.map((e) => (
          <TimelineItem
            key={e.company + e.dates}
            dates={e.dates}
            current={e.current}
            title={e.role}
            sub={e.company}
            meta={e.type}
          />
        ))}
      </ol>

      <h3 className="subhead" data-reveal>
        Education
      </h3>
      <ol className="timeline timeline--muted">
        {education.map((e) => (
          <TimelineItem key={e.title} dates={e.dates} title={e.title} sub={e.school} />
        ))}
      </ol>
    </div>
  </section>
);

export const Process = () => (
  <section className="section process" id="process">
    <div className="container">
      <SectionHead title="How I build" intro="The same five steps, whatever the size of the project." />
      <ol className="process__steps">
        {process.map((s, i) => (
          <li className="process__step" key={s.title} data-reveal>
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
      <div className="band" data-reveal>
        <span className="band__icon">
          <Icon name="mail" size={24} />
        </span>
        <div>
          <h3>Clear communication runs through every step</h3>
          <p>
            You always know what I'm working on, what's blocking it and what the trade-offs are,
            so there are no surprises at launch.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export const Services = () => (
  <section className="section" id="services">
    <div className="container">
      <SectionHead title="Services" intro="Where I fit in a team, from the first sketch to the shipped app." />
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
      <span className="ticker__sep" aria-hidden="true">
        {"{ }"}
      </span>
    </React.Fragment>
  ));
  return (
    <div className="ticker" aria-label={ticker.join(", ")}>
      <div className="ticker__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
};

export const Stack = () => (
  <section className="section" id="stack">
    <div className="container">
      <SectionHead title="Stack" intro="The languages and frameworks I reach for every week." />
      <div className="stack__grid">
        {stack.map((g) => (
          <div className="card stack__group" key={g.group} data-reveal>
            <h3 className="stack__title">{g.group}</h3>
            <p className="card__text">{g.note}</p>
            <ul className="chips">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Contact = () => (
  <footer className="contact" id="contact">
    <span className="contact__glyph contact__glyph--a" aria-hidden="true">{"{ }"}</span>
    <span className="contact__glyph contact__glyph--b" aria-hidden="true">&lt;/&gt;</span>
    <span className="contact__glyph contact__glyph--c" aria-hidden="true">( )</span>

    <div className="container contact__inner">
      <h2 className="contact__title">Got a gig? Let's talk.</h2>
      <p className="contact__intro">
        Hiring a full-stack engineer, or need a product built from scratch? I'd love to hear from
        you.
      </p>
      <div className="contact__actions">
        <a href={`mailto:${profile.email}`} className="pill pill--solid">
          Email me <Icon name="mail" size={16} />
        </a>
        <a href={profile.linkedin} className="pill" target="_blank" rel="noreferrer">
          <Icon name="linkedin" size={15} /> LinkedIn <Icon name="arrowRight" size={16} />
        </a>
        <a href={profile.github} className="pill" target="_blank" rel="noreferrer">
          <Icon name="github" size={16} /> GitHub <Icon name="arrowRight" size={16} />
        </a>
        <a href={profile.cv} className="pill" download>
          Download CV <Icon name="download" size={16} />
        </a>
      </div>
      <p className="contact__meta">
        {profile.name}, {profile.role}. Based in {profile.location}, open to remote work.
      </p>
      <p className="contact__copy">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </div>
  </footer>
);

const pastFirstScreen = () => window.innerHeight * 0.8;

export const BackToTop = () => {
  const visible = useScrolledPast(pastFirstScreen);
  return (
    <a
      href="#top"
      className={`to-top ${visible ? "to-top--visible" : ""}`}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <Icon name="arrowUp" size={18} />
    </a>
  );
};
