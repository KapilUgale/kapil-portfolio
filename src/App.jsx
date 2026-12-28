
import { useEffect, useState, useCallback } from "react";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import Cursor from "./components/Cursor";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import ThemeToggle from "./components/ThemeToggle";
import Chatbot from "./components/Chatbot";

export default function App() {
  const [loading, setLoading] = useState(true);

  const finishLoading = useCallback(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let frame;

    const raf = (time) => { 
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      {loading && (
        <Preloader onComplete={finishLoading} />
      )}

      <ScrollProgress />
      <Cursor />

      <div className="portfolio-background min-h-screen text-white relative">

        <div className="global-background-effects">
          <div className="global-purple-glow" />
          <div className="global-blue-glow" />
        </div>

        <div className="relative z-10">

          <Navbar />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <Contact />
          </main>

          <Footer />

        </div>
      </div>

      <Chatbot />
      <ThemeToggle />
      <BackToTop />
    </>
  );
}
