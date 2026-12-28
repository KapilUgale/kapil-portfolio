
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const links = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Certifications",
  "Contact",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Navbar scroll effect
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.toLowerCase()))
      .filter(Boolean);
    let frame = 0;

    const update = () => {
      frame = 0;
      const nextScrolled = window.scrollY > 30;
      setScrolled((current) =>
        current === nextScrolled ? current : nextScrolled
      );
      let current = "";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 160) {
          current = section.id;
        }
      });

      setActive((activeSection) =>
        activeSection === current ? activeSection : current
      );
    };

    const scheduleUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  // Close menu on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Navigation link animation
  const linkVariants = {
    hidden: {
      opacity: 0,
      y: 12,
    },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.07,
        duration: 0.35,
      },
    }),
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full
      transition-all duration-500
      ${
        scrolled
          ? "bg-[#0d0b16]/95 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_35px_rgba(0,0,0,0.2)]"
          : "bg-[#0d0b16]/55 backdrop-blur-xl border-b border-white/[0.04]"
      }`}
    >

      <nav className="section-wrap h-[76px]
        flex items-center justify-between">

        {/* LOGO */}

        <motion.a
          href="#home"
          onClick={() => setOpen(false)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="group relative flex items-center gap-2"
        >

          <motion.div
            whileHover={{ scale: 1.08, rotate: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative w-10 h-10 rounded-xl
            bg-gradient-to-br from-violet-500/20 to-blue-500/20
            border border-violet-400/20
            flex items-center justify-center
            shadow-[0_0_25px_rgba(139,92,246,0.08)]"
          >
            <span className="text-sm font-bold tracking-tight">
              K<span className="text-violet-400">U</span>
            </span>

            {/* Logo glow */}
            <span className="absolute inset-0 rounded-xl
              bg-violet-500/10 blur-xl opacity-0
              group-hover:opacity-100 transition-opacity" />
          </motion.div>

          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-wide text-white">
              KAPIL UGALE
            </span>

            <span className="text-[9px] tracking-[.2em]
              text-white/35 uppercase">
              Developer Portfolio
            </span>
          </div>

        </motion.a>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden md:flex items-center gap-7 lg:gap-9">

          {links.map((link, i) => {
            const isActive = active === link.toLowerCase();

            return (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.08,
                }}
                onClick={() => setActive(link.toLowerCase())}
                className={`relative py-2 text-[13px]
                font-medium transition-colors duration-300
                ${
                  isActive
                    ? "text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >

                {link}

                {/* Animated underline */}

                <motion.span
                  className="absolute left-0 right-0 -bottom-1
                  h-[2px] rounded-full
                  bg-gradient-to-r from-violet-400 to-blue-400"
                  initial={false}
                  animate={{
                    scaleX: isActive ? 1 : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: "center" }}
                />

                {/* Hover indicator */}

                {!isActive && (
                  <span className="absolute left-0 right-0
                    -bottom-1 h-[2px] rounded-full
                    bg-violet-400/60 scale-x-0
                    group-hover:scale-x-100
                    transition-transform duration-300" />
                )}

              </motion.a>
            );
          })}

        </div>

        {/* DESKTOP CTA */}

        <motion.a
          href="#contact"
          whileHover={{
            scale: 1.04,
            y: -2,
          }}
          whileTap={{ scale: 0.96 }}
          className="hidden md:flex relative items-center
          gap-2 overflow-hidden rounded-full
          px-5 py-2.5 text-sm font-semibold
          border border-violet-400/30
          bg-violet-500/[0.08]
          text-white
          hover:border-violet-400/60
          hover:bg-violet-500/15
          transition-all duration-300
          shadow-[0_0_20px_rgba(139,92,246,0.06)]"
        >

          <Sparkles
            size={14}
            className="text-violet-300"
          />

          Let's Talk

          <ArrowUpRight
            size={15}
            className="text-violet-300"
          />

        </motion.a>

        {/* MOBILE MENU BUTTON */}

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="md:hidden w-10 h-10 rounded-xl
          border border-white/10 bg-white/[0.04]
          flex items-center justify-center
          text-white hover:bg-violet-500/10
          transition-colors"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>

      </nav>

      {/* MOBILE NAVIGATION */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden overflow-hidden
            border-t border-white/[0.06]
            bg-[#100e1b]/95 backdrop-blur-2xl"
          >

            <div className="section-wrap py-5 flex flex-col">

              <p className="mono text-[10px] tracking-[.25em]
                text-violet-300/70 mb-4">
                NAVIGATION
              </p>

              {links.map((link, i) => {
                const isActive = active === link.toLowerCase();

                return (
                  <motion.a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    custom={i}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                    onClick={() => {
                      setActive(link.toLowerCase());
                      setOpen(false);
                    }}
                    className={`flex items-center
                    justify-between py-3.5
                    border-b border-white/[0.05]
                    text-sm transition-colors
                    ${
                      isActive
                        ? "text-violet-300"
                        : "text-white/70 hover:text-white"
                    }`}
                  >

                    <span className="flex items-center gap-3">
                      <span className="mono text-[10px] text-white/25">
                        0{i + 1}
                      </span>

                      {link}
                    </span>

                    <ArrowUpRight
                      size={15}
                      className={isActive
                        ? "text-violet-300"
                        : "text-white/25"}
                    />

                  </motion.a>
                );
              })}

              {/* Mobile CTA */}

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                onClick={() => setOpen(false)}
                className="mt-5 flex items-center
                justify-center gap-2 rounded-xl
                bg-gradient-to-r from-violet-600 to-blue-600
                py-3.5 text-sm font-semibold text-white
                shadow-[0_5px_25px_rgba(139,92,246,0.2)]"
              >
                Let's work together
                <ArrowUpRight size={16} />
              </motion.a>

              <p className="text-center text-[10px]
                text-white/25 tracking-widest mt-5">
                BUILDING • LEARNING • INNOVATING
              </p>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
