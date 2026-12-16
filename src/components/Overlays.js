import React, { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { profile, experience, education, resume } from "../content";
import { defaultSettings, monthLabel } from "../hooks";

/* ---------- Modal dialog (native <dialog>: focus trap and Escape built in) ---------- */
export const Dialog = ({ open, onClose, className = "", labelledBy, children }) => {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d || typeof d.showModal !== "function") return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // click on the backdrop
      }}
    >
      {open && children}
    </dialog>
  );
};

const CloseButton = ({ onClick, label }) => (
  <button className="icon-btn dialog__close" onClick={onClick} aria-label={label}>
    <Icon name="close" size={18} />
  </button>
);

/* ---------- Accessibility / display settings ---------- */
const toggles = [
  ["contrast", "High contrast", "Stronger text colours, no background patterns."],
  ["readable", "Readable font", "Plain lettering with wider spacing."],
  ["underline", "Underline links", "Make every link easy to spot."],
  ["standardCursor", "Standard cursor", "Remove the ring that follows your pointer."],
  ["stopMotion", "Stop animations", "Freeze motion across the site."],
];

export const A11yPanel = ({ open, onClose, settings, setSettings }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target) && !e.target.closest(".a11y-trigger")) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    ref.current?.querySelector("button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open, onClose]);

  const set = (key, value) => setSettings((s) => ({ ...s, [key]: value }));

  return (
    <div
      ref={ref}
      id="a11y-panel"
      className={`a11y ${open ? "a11y--open" : ""}`}
      role="dialog"
      aria-label="Display settings"
      hidden={!open}
    >
      <div className="a11y__head">
        <h2>Display settings</h2>
        <button className="link-btn" onClick={() => setSettings(defaultSettings)}>
          Reset to default
        </button>
      </div>
      <div className="a11y__row">
        <span className="a11y__label" id="text-size-label">
          Text size
        </span>
        <div className="seg" role="group" aria-labelledby="text-size-label">
          {["A", "A+", "A++"].map((t, i) => (
            <button
              key={t}
              aria-pressed={settings.textSize === i}
              className={settings.textSize === i ? "is-on" : ""}
              onClick={() => set("textSize", i)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      {toggles.map(([key, label, hint]) => (
        <div className="a11y__row" key={key}>
          <span>
            <span className="a11y__label" id={`lbl-${key}`}>
              {label}
            </span>
            <span className="a11y__hint">{hint}</span>
          </span>
          <button
            role="switch"
            aria-checked={settings[key]}
            aria-labelledby={`lbl-${key}`}
            className="switch"
            onClick={() => set(key, !settings[key])}
          >
            <span />
          </button>
        </div>
      ))}
    </div>
  );
};

/* ---------- Résumé ---------- */
export const ResumeDialog = ({ open, onClose }) => (
  <Dialog open={open} onClose={onClose} className="dialog--resume" labelledBy="resume-title">
    <div className="resume__bar">
      <div>
        <p className="mono-label">A little more about me</p>
        <h2 id="resume-title">My résumé.</h2>
      </div>
      <div className="resume__actions">
        <a href={profile.cv} className="btn-wine" download>
          <Icon name="download" size={16} /> Download PDF
        </a>
        <CloseButton onClick={onClose} label="Close résumé" />
      </div>
    </div>
    <div className="resume__body">
      <p className="resume__summary">{resume.summary}</p>

      <ResumeBlock n="01" kicker="Experience" title="Building, end to end.">
        {experience.map((e) => (
          <div className="resume__row" key={e.role + e.start}>
            <div>
              <h4>{e.role}</h4>
              <p>{e.company} · {e.type}</p>
              <p className="resume__dates">
                {monthLabel(e.start)} to {monthLabel(e.end)}
              </p>
            </div>
            <p>{e.points[0]}</p>
          </div>
        ))}
      </ResumeBlock>

      <ResumeBlock n="02" kicker="Skills" title="What I work with.">
        {resume.skills.map(([k, v]) => (
          <div className="resume__row" key={k}>
            <h4>{k}</h4>
            <p>{v}</p>
          </div>
        ))}
      </ResumeBlock>

      <ResumeBlock n="03" kicker="Education" title="Where I learned.">
        {education.map((e) => (
          <div className="resume__row" key={e.title}>
            <h4>{e.title}</h4>
            <p>
              {e.school}, {e.dates}
            </p>
          </div>
        ))}
        <div className="resume__row">
          <h4>Languages</h4>
          <p>{resume.languages}</p>
        </div>
      </ResumeBlock>
    </div>
  </Dialog>
);

const ResumeBlock = ({ n, kicker, title, children }) => (
  <section className="resume__block">
    <header>
      <span className="resume__num">{n}</span>
      <div>
        <p className="mono-label">{kicker}</p>
        <h3>{title}</h3>
      </div>
    </header>
    {children}
  </section>
);

/* ---------- Contact form (Netlify Forms) ---------- */
const encode = (data) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");

export const ContactDialog = ({ open, onClose }) => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  useEffect(() => {
    if (open) setStatus("idle");
  }, [open]);

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...data }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} className="dialog--contact" labelledBy="contact-title">
      <CloseButton onClick={onClose} label="Close contact form" />
      <h2 id="contact-title" className="contact-form__title">
        Let's start a <span className="squiggle">conversation</span>!
      </h2>
      <p className="contact-form__intro">
        Have a role, a project or a question? Send it here and it lands straight in my inbox.
      </p>
      {status === "sent" ? (
        <div className="contact-form__done" role="status">
          <Icon name="check" size={40} />
          <h3>Thanks, your message is on its way.</h3>
          <p>I'll get back to you soon.</p>
        </div>
      ) : (
        <form className="contact-form" name="contact" method="POST" onSubmit={submit}>
          <p className="contact-form__note">All fields are required except phone number.</p>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Leave this empty: <input name="bot-field" />
            </label>
          </p>
          <div className="contact-form__grid">
            <label>
              Name
              <input name="name" required autoComplete="name" placeholder="Your full name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              Phone number (optional)
              <input name="phone" type="tel" autoComplete="tel" placeholder="Include country code" />
            </label>
            <label>
              Subject
              <input name="subject" required placeholder="What's on your mind?" />
            </label>
            <label className="span-2">
              Your message
              <textarea name="message" required rows="5" placeholder="Tell me about the role, the project or the idea..." />
            </label>
          </div>
          {status === "error" && (
            <p className="contact-form__error" role="alert">
              That didn't send. Please email me at {profile.email} instead.
            </p>
          )}
          <button className="btn-wine btn-wide" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"} <Icon name="send" size={16} />
          </button>
        </form>
      )}
    </Dialog>
  );
};

/* ---------- Pointer ring (fine pointers only) ---------- */
export const CursorRing = ({ disabled }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (disabled || !window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return undefined;
    const el = ref.current;
    let x = -100, y = -100, cx = -100, cy = -100, raf;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      const hot = e.target.closest && e.target.closest("a, button, input, textarea, label, [role=switch]");
      el.classList.toggle("is-hot", !!hot);
      el.classList.add("is-on");
    };
    const leave = () => el.classList.remove("is-on");
    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [disabled]);
  if (disabled) return null;
  return <div ref={ref} className="cursor-ring" aria-hidden="true" />;
};
