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
  Stack,
  Contact,
  BackToTop,
} from "./components/Sections";
import { useReveal } from "./hooks";

function App() {
  useReveal();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <Hero />
      <main id="main" className="page">
        <OnThisPage />
        <About />
        <Work />
        <Experience />
        <Process />
        <Services />
        <Ticker />
        <Stack />
      </main>
      <Contact />
      <BackToTop />
    </>
  );
}

export default App;
