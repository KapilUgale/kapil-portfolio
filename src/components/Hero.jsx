
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import TypingText from "./TypingText";

// Inside your JSX:
<h2 className="text-xl md:text-3xl font-semibold">
  I'm a <TypingText />
</h2>

export default function Hero() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 180]
  );

  // Arrow Up Right Icon
  const ArrowUpRight = () => (
    <svg width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );

  // Arrow Down Icon
  const ArrowDown = () => (
    <svg width="16" height="16" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );

  // Download Icon
  const DownloadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5M12 15V3" />
    </svg>
  );

  // Email Icon
  const EmailIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );

  // GitHub Icon
  const GitHub = () => (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );

  // LinkedIn Icon
  const LinkedIn = () => (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.34 18.5H4.36V9h2.98v9.5ZM5.85 7.7a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46ZM19 18.5h-2.97v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.74V9h2.85v1.3h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.56 1.98 3.56 4.55v5.19Z" />
    </svg>
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >

      {/* BACKGROUND EFFECTS */}

      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="absolute w-[500px] h-[500px] rounded-full bg-violet-700/15 blur-[140px] top-20 left-[-200px]" />

      <div className="absolute w-[450px] h-[450px] rounded-full bg-blue-700/10 blur-[140px] bottom-0 right-[-150px]" />

      <div className="section-wrap relative grid lg:grid-cols-2 items-center gap-8">

        {/* LEFT CONTENT */}

        <div className="z-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mono text-xs tracking-[.25em] text-violet-300 mb-8"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-3 animate-pulse" />
            FULL-STACK DEVELOPER
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-6xl sm:text-7xl lg:text-[92px] font-bold tracking-[-.07em] leading-[.98]"
          >
            Kapil
            <br />
            <span className="gradient-text">
              Ugale.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-8 text-lg md:text-xl text-white/55 max-w-lg leading-relaxed"
          >
           Computer Engineering graduate passionate about building full-stack applications and practical AI-powered solutions. Interested in developing scalable applications, integrating APIs and solving real-world problems through technology.
          </motion.p>

          {/* MAIN BUTTONS */}

          <div className="flex flex-wrap gap-4 mt-9">

            <a
              href="#projects"
              className="rounded-full bg-violet-500 hover:bg-violet-400 px-7 py-4 font-semibold flex items-center gap-2 transition"
            >
              View Projects
              <ArrowUpRight />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 hover:border-violet-400 px-7 py-4 transition"
            >
              Get in Touch
            </a>

            {/* RESUME DOWNLOAD BUTTON */}

            <motion.a
              href="/resume.pdf"
              download="Kapil_Ugale_Resume.pdf"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full border border-violet-400/30
              bg-violet-500/10 hover:bg-violet-500/20
              hover:border-violet-400/60
              px-7 py-4 font-semibold text-white/85
              flex items-center gap-2 transition-all duration-300"
            >
              <DownloadIcon />
              Download Resume
            </motion.a>

          </div>

          {/* SOCIAL LINKS */}

          <div className="flex items-center gap-5 mt-10">

            {/* GitHub */}

            <a
              href="https://github.com/KapilUgale"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="text-white/45 hover:text-violet-400
              hover:-translate-y-1 transition-all duration-300"
            >
              <GitHub />
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/kapil-ugale/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="text-white/45 hover:text-violet-400
              hover:-translate-y-1 transition-all duration-300"
            >
              <LinkedIn />
            </a>

            {/* Email */}

            <a
              href="mailto:kapilugale1@gmail.com"
              aria-label="Email"
              title="Send me an email"
              className="text-white/45 hover:text-violet-400
              hover:-translate-y-1 transition-all duration-300"
            >
              <EmailIcon />
            </a>

            <a
  href="https://x.com/KapilUgale45"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="X"
  title="Follow me on X"
  className="text-white/45 hover:text-violet-400
  hover:-translate-y-1 transition-all duration-300"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.636 7.584H.474l8.6-9.83L0 1.153h7.594l5.243 6.932zm-1.292 19.49h2.039L6.486 3.245H4.298z" />
  </svg>
</a>

            <span className="w-px h-5 bg-white/15" />

            <span className="text-xs text-white/35">
              Let's connect
            </span>

          </div>

        </div>

        {/* RIGHT SIDE - PERSONAL PHOTO */}

        <motion.div
          style={{ y: parallaxY }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative mx-auto w-full max-w-[420px] px-4"
        >

          {/* PHOTO GLOW */}

          <div className="absolute inset-0 bg-violet-600/20 blur-[100px] rounded-full" />

          {/* PHOTO FRAME */}

          <div className="relative rounded-[40px] overflow-hidden border border-violet-400/30 bg-white/5 shadow-[0_0_80px_rgba(139,92,246,0.25)]">

            <img
              src="/kapil.png"
              alt="Kapil Ugale"
              className="w-full h-[480px] object-cover object-center"
            />

          </div>

          {/* FLOATING LABEL 
          {<motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-6 -left-2 md:-left-8 glass rounded-xl px-5 py-4 mono text-xs text-white/70 shadow-xl"
          >
            <span className="text-violet-300">{"<"}</span>
            heyy
            <span className="text-violet-300"> {"/>"}</span>
          </motion.div>
          */}

          {/* FLOATING STATUS */}

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-8 -right-2 md:-right-6 glass rounded-xl px-4 py-3 text-xs text-white/70"
          >
            <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
            Open to opportunities
          </motion.div>

        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2 text-xs mono"
      >
        SCROLL TO EXPLORE
        <ArrowDown />
      </a>

    </section>
  );
}
