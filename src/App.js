import { useCallback, useMemo, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import {
  Hero,
  OnThisPage,
  About,
  Work,
  Experience,
  Process,
  Services,
  Ticker,
  Tools,
  Testimonials,
  Contact,
  BackToTop,
} from "./components/Sections";
import { A11yPanel, ResumeDialog, ContactDialog, CursorRing } from "./components/Overlays";
import { sections } from "./content";
import { useActiveSection, useReveal, useSettings } from "./hooks";

function App() {
  useReveal();
  const [settings, setSettings] = useSettings();
  const [a11yOpen, setA11yOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const active = useActiveSection(ids);

  const toggleA11y = useCallback(() => setA11yOpen((o) => !o), []);
  const openA11y = useCallback(() => setA11yOpen(true), []);
  const closeA11y = useCallback(() => setA11yOpen(false), []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header
        active={active}
        onResume={() => setResumeOpen(true)}
        onContact={() => setContactOpen(true)}
        onA11y={toggleA11y}
        a11yOpen={a11yOpen}
      />
      <A11yPanel open={a11yOpen} onClose={closeA11y} settings={settings} setSettings={setSettings} />
      <Hero />
      <main id="main" className="page">
        <OnThisPage active={active} />
        <About />
        <Work />
        <Experience />
        <Process onA11y={openA11y} />
        <Services />
        <Ticker />
        <Tools />
        <Testimonials />
      </main>
      <Contact onMessage={() => setContactOpen(true)} />
      <BackToTop />
      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
      <CursorRing disabled={settings.standardCursor || settings.stopMotion} />
    </>
  );
}

export default App;
