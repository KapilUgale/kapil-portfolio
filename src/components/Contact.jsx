
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Copy,
  Check,
  Download,
  Send,
  MessageCircle,
  ExternalLink,
  Code2,
} from "lucide-react";

const email = "kapilugale1@gmail.com";

const socialLinks = [
  {
    name: "GitHub",
    username: "Explore my projects",
    url: "https://github.com/KapilUgale",
    icon: "github",
  },
  {
    name: "LinkedIn",
    username: "Connect professionally",
    url: "https://www.linkedin.com/in/kapil-ugale/",
    icon: "linkedin",
  },
];

// GitHub SVG icon
function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.06c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.72.78 1.15 1.77 1.15 2.98 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

// LinkedIn SVG icon
function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.94 18.55H4.96V9h2.98v9.55ZM6.45 7.7a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.1 10.85h-2.98V13.9c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.25V9h2.86v1.3h.04c.4-.75 1.37-1.55 2.82-1.55 3.02 0 3.58 1.99 3.58 4.57v5.23Z" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative section-wrap py-20 md:py-24 overflow-hidden"
    >

      {/* Background effects */}

      <div className="absolute w-96 h-96 bg-violet-600/[0.08]
        blur-[150px] top-10 right-[-150px] pointer-events-none" />

      <div className="absolute w-80 h-80 bg-blue-600/[0.07]
        blur-[130px] bottom-0 left-[-120px] pointer-events-none" />

      <div className="relative">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-violet-400" />
            <p className="mono text-xs tracking-[.25em] text-violet-300">
              05 / GET IN TOUCH
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mt-8">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <p className="text-violet-300 text-sm font-medium mb-3">
              HAVE AN IDEA? LET'S MAKE IT HAPPEN.
            </p>

            <h2 className="text-5xl md:text-7xl font-bold
              tracking-tight leading-[1.1]">
              Let's build
              <br />
              something
              <br />
              <span className="gradient-text">
                meaningful.
              </span>
            </h2>

            <p className="text-white/50 mt-5 max-w-lg
              text-base md:text-lg leading-relaxed">
              I'm always interested in connecting with developers,
              exploring innovative ideas, and discussing exciting
              software development opportunities.
              Let's connect and create something impactful together.
            </p>

            {/* Availability */}

            <div className="flex items-center gap-3 mt-6">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full
                  animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-3 w-3
                  rounded-full bg-emerald-400" />
              </span>

              <span className="text-sm text-white/65">
                Open to opportunities and collaborations
              </span>
            </div>

            {/* Social links */}

            <div className="mt-8">
              <p className="mono text-[10px] tracking-[.2em]
                text-white/35 mb-3">
                FIND ME ONLINE
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4 }}
                    className="group flex items-center gap-3
                    px-4 py-3 rounded-xl
                    bg-white/[0.035] hover:bg-white/[0.07]
                    transition-all duration-300"
                  >
                    <span className="text-violet-300">
                      {item.icon === "github"
                        ? <GithubIcon />
                        : <LinkedinIcon />}
                    </span>

                    <div>
                      <p className="text-sm text-white/85 font-medium">
                        {item.name}
                      </p>

                      <p className="text-[10px] text-white/35 mt-1">
                        {item.username}
                      </p>
                    </div>

                    <ExternalLink
                      size={13}
                      className="text-white/30
                      group-hover:text-violet-300 ml-2"
                    />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Resume Download */}

            <motion.a
              href="/resume.pdf"
              download="Kapil_Ugale_Resume.pdf"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 mt-5
              px-6 py-3.5 rounded-xl
              bg-white/[0.045] hover:bg-violet-500/10
              text-white/80 hover:text-violet-300
              transition-all duration-300 shadow-lg"
            >
              <Download size={19} />

              <span className="text-sm font-semibold">
                Download Resume
              </span>

              <ArrowUpRight size={16} />
            </motion.a>

          </motion.div>

          {/* RIGHT CONTACT CARD */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >

            <div className="relative rounded-3xl
              glass p-6 md:p-8
              shadow-[0_15px_60px_rgba(0,0,0,0.18)]">

              <div className="flex items-center justify-between">

                <div className="w-12 h-12 rounded-2xl
                  bg-violet-500/10 text-violet-300
                  flex items-center justify-center">
                  <MessageCircle size={23} />
                </div>

                <span className="mono text-[10px]
                  tracking-widest text-white/30">
                  LET'S CONNECT
                </span>

              </div>

              <h3 className="text-3xl md:text-4xl font-bold mt-5">
                Let's talk.
              </h3>

              <p className="text-white/45 mt-3 text-sm
                leading-7 max-w-sm">
                Have a project, job opportunity, or just want
                to exchange ideas? My inbox is always open.
              </p>

              {/* Email CTA */}

              <a
                href={`mailto:${email}?subject=${encodeURIComponent(
                  "Let's Connect"
                )}`}
                className="mt-6 flex items-center justify-between
                gap-4 rounded-xl bg-violet-500
                hover:bg-violet-400 transition-all duration-300
                p-4 font-semibold text-white group"
              >

                <span className="flex items-center gap-3">
                  <Mail size={20} />
                  Send me an email
                </span>

                <ArrowUpRight
                  size={21}
                  className="group-hover:translate-x-1
                  group-hover:-translate-y-1 transition-transform"
                />

              </a>

              {/* Copy email */}

              <button
                onClick={copyEmail}
                className="mt-3 w-full flex items-center
                justify-between gap-3 p-4 rounded-xl
                bg-white/[0.035] hover:bg-white/[0.07]
                transition-all duration-300 text-left"
              >

                <span className="flex items-center gap-3">
                  <Mail size={17} className="text-violet-300" />

                  <span className="text-sm text-white/65">
                    {email}
                  </span>
                </span>

                {copied ? (
                  <span className="flex items-center gap-1
                    text-emerald-400 text-xs">
                    <Check size={15} />
                    Copied
                  </span>
                ) : (
                  <Copy size={16} className="text-white/40" />
                )}

              </button>

              <div className="h-px bg-white/10 my-6" />

              {/* Additional information */}

              <div className="grid grid-cols-2 gap-5">

                <div>
                  <div className="flex items-center gap-2 text-violet-300">
                    <Code2 size={16} />

                    <span className="mono text-[10px] tracking-wider">
                      INTERESTS
                    </span>
                  </div>

                  <p className="text-white/60 text-xs mt-2 leading-6">
                    Full-Stack Development
                    <br />
                    AI & Software Engineering
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-violet-300">
                    <Send size={16} />

                    <span className="mono text-[10px] tracking-wider">
                      CONNECT
                    </span>
                  </div>

                  <p className="text-white/60 text-xs mt-2 leading-6">
                    Professional Networking
                    <br />
                    Project Collaborations
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
