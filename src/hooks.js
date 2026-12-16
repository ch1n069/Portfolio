import { useEffect, useState } from "react";

// Adds "is-visible" to every [data-reveal] element as it scrolls into view.
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Returns the id of the section currently in the middle of the screen.
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.4;
      let current = null;
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

// True once the page has scrolled past `offset` pixels.
export function useScrolledPast(offset) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [offset]);
  return past;
}

// Display settings from the accessibility panel, saved in this browser.
export const defaultSettings = {
  textSize: 0, // 0, 1, 2 -> A, A+, A++
  contrast: false,
  readable: false,
  underline: false,
  standardCursor: false,
  stopMotion: false,
};
const SETTINGS_KEY = "bg-display-settings";

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      return { ...defaultSettings, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") };
    } catch (e) {
      return defaultSettings;
    }
  });
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textSize = String(settings.textSize);
    root.classList.toggle("a11y-contrast", settings.contrast);
    root.classList.toggle("a11y-readable", settings.readable);
    root.classList.toggle("a11y-underline", settings.underline);
    root.classList.toggle("a11y-still", settings.stopMotion);
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      /* storage unavailable: settings last for this visit only */
    }
  }, [settings]);
  return [settings, setSettings];
}

// "2023-10" -> "Oct 2023"
export function monthLabel(ym) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleString("en-US", { month: "short", year: "numeric" });
}

// Inclusive length of a role, e.g. "2 yrs 4 mos".
export function durationLabel(start, end) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end.split("-").map(Number);
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}
