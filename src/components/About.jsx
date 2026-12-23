
import React from "react";
import { motion } from "motion/react";

// Icons
function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round"
      className="w-5 h-5">
      <path d="m8 17-5-5 5-5M16 7l5 5-5 5M14 4l-4 16" />
    </svg>
  );
}

function BrainIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round"
      className="w-5 h-5">
      <path d="M12 18V5M9 5a3 3 0 0 0-6 0 3 3 0 0 0 0 6 3 3 0 0 0 3 5 3 3 0 0 0 6 2M15 5a3 3 0 0 1 6 0 3 3 0 0 1 0 6 3 3 0 0 1-3 5 3 3 0 0 1-6 2" />
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round"
      className="w-5 h-5">
      <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2 0-2.7-.8-.7-2-.7-3 0Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.5C14.5 5 19 3 21 3c0 2-2 6.5-5.5 10a22 22 0 0 1-3.5 2Z" />
      <path d="m9 12-4 1 1-4M12 15l-1 4 4-1" />
    </svg>
  );
}

const highlights = [
  {
    icon: CodeIcon,
    number: "01",
    title: "Full-Stack Development",
    desc: "Building responsive and scalable web applications with modern frontend frameworks, backend technologies, and database systems.",
    tags: ["React", "Python", "Flask"]
  },
  {
    icon: BrainIcon,
    number: "02",
    title: "AI & Intelligent Systems",
    desc: "Exploring artificial intelligence, machine learning, and data-driven solutions to develop smarter and more efficient applications.",
    tags: ["AI", "Machine Learning", "RAG"]
  },
  {
    icon: RocketIcon,
    number: "03",
    title: "Problem Solving",
    desc: "Turning ideas into practical solutions through analytical thinking, continuous learning, experimentation, and innovation.",
    tags: ["Logic", "Innovation", "Development"]
  }
];

const floatingLogos = [
  { name: "Python", logo: "python", x: "5%", y: "12%", delay: 0 },
  { name: "React", logo: "react", x: "85%", y: "8%", delay: 0.5 },
  { name: "JavaScript", logo: "javascript", x: "88%", y: "65%", delay: 1 },
  { name: "Git", logo: "git", x: "3%", y: "75%", delay: 1.5 },
];

// Floating technology decorations
function TechDecoration({ name, logo, x, y, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{
        opacity: [0.3, 0.7, 0.3],
        y: [0, -7, 0],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      style={{ left: x, top: y }}
      className="absolute hidden md:flex items-center
      justify-center w-9 h-9 rounded-full
      bg-white/[0.035] border border-white/[0.04]
      backdrop-blur-sm pointer-events-none"
      title={name}
    >
      <img
        src={`https://cdn.simpleicons.org/${logo}`}
        alt={name}
        className="w-4 h-4 object-contain opacity-75"
        loading="lazy"
      />
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative section-wrap pt-24 pb-20 md:pt-28 md:pb-24 overflow-hidden"
    >

      {/* Ambient background */}

      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute w-[420px] h-[420px]
          rounded-full bg-violet-700/10
          blur-[140px] top-[10%] left-[-180px]" />

        <div className="absolute w-[380px] h-[380px]
          rounded-full bg-blue-700/10
          blur-[140px] bottom-0 right-[-150px]" />

      </div>

      <div className="relative z-10">

        {/* Section label */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="w-8 h-[2px] bg-violet-400" />

          <p className="mono text-[10px] tracking-[.25em]
            text-violet-300">
            ABOUT ME
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2
          gap-9 lg:gap-14 mt-7">

          {/* LEFT SIDE */}

          <div className="relative">

            {floatingLogos.map((item) => (
              <TechDecoration key={item.name} {...item} />
            ))}

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <h2 className="text-4xl md:text-5xl
                xl:text-6xl font-bold
                leading-[1.1] tracking-tight">
                Turning ideas
                <br />
                into{" "}
                <span className="gradient-text">
                  digital solutions.
                </span>
              </h2>

              {/* Animated underline */}

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 65 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3 }}
                className="h-1 bg-gradient-to-r
                from-violet-500 to-blue-500
                rounded-full mt-5"
              />

              <p className="text-white/65 text-base
                leading-relaxed mt-5">
                I'm Kapil Ugale, a Computer Engineering graduate
                and aspiring Software Developer with a strong
                interest in full-stack development, artificial
                intelligence, and emerging technologies.
              </p>

              <p className="text-white/45 text-sm
                leading-7 mt-3">
                My experience includes developing web applications,
                working with backend systems, managing databases,
                and exploring AI-powered solutions. Through academic,
                personal, and internship projects, I've gained
                practical experience in creating applications
                that solve real-world problems.
              </p>

              <p className="text-white/45 text-sm
                leading-7 mt-3">
                I enjoy learning new technologies, writing efficient
                code, and collaborating on ideas that combine
                functionality with thoughtful user experiences.
                My goal is to continuously grow as a developer
                and contribute to meaningful software solutions.
              </p>

              {/* Education and focus */}

              <div className="grid grid-cols-2 gap-5
                mt-6 pt-5 border-t border-white/10">

                <div>
                  <p className="mono text-[10px]
                    tracking-[.2em] text-violet-300">
                    EDUCATION
                  </p>

                  <p className="text-white/85 text-sm
                    font-medium mt-2">
                    B.E. Computer Engineering
                  </p>

                  <p className="text-white/35 text-xs mt-1">
                    2023-2026. University of Mumbai
                  </p>
                </div>

                <div>
                  <p className="mono text-[10px]
                    tracking-[.2em] text-violet-300">
                    FOCUS AREA
                  </p>

                  <p className="text-white/85 text-sm
                    font-medium mt-2">
                    Full-Stack & AI
                  </p>

                  <p className="text-white/35 text-xs mt-1">
                    Scalable, useful applications
                  </p>
                </div>

              </div>

            </motion.div>
          </div>

          {/* RIGHT SIDE - HIGHLIGHTS */}

          <div className="flex flex-col gap-3">

            {highlights.map(
              ({ icon: Icon, number, title, desc, tags }, i) => (

                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.55,
                    delay: i * 0.12
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden
                  rounded-2xl glass
                  border border-white/10
                  p-4 md:p-5
                  hover:border-violet-400/30
                  hover:shadow-[0_10px_35px_rgba(139,92,246,0.08)]
                  transition-all duration-300"
                >

                  {/* Card glow */}

                  <div className="absolute w-28 h-28
                    bg-violet-500/10 blur-[60px]
                    -right-10 -top-10 opacity-0
                    group-hover:opacity-100 transition-opacity" />

                  <div className="relative">

                    <div className="flex items-center
                      justify-between">

                      <div className="w-10 h-10 rounded-xl
                        bg-violet-500/[0.08]
                        border border-violet-400/10
                        text-violet-300
                        flex items-center justify-center
                        group-hover:bg-violet-500/[0.15]
                        group-hover:scale-105
                        transition-all duration-300">
                        <Icon />
                      </div>

                      <span className="mono text-xs text-white/20">
                        / {number}
                      </span>

                    </div>

                    <h3 className="text-lg font-semibold
                      text-white mt-3
                      group-hover:text-violet-200
                      transition-colors">
                      {title}
                    </h3>

                    <p className="text-white/45 mt-2
                      text-xs md:text-sm leading-6">
                      {desc}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] tracking-wide
                          px-2.5 py-1 rounded-lg
                          bg-white/[0.025]
                          border border-white/[0.07]
                          text-white/45"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                  </div>

                </motion.div>
              )
            )}

          </div>

        </div>

        {/* Bottom separator */}

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-px bg-gradient-to-r
          from-transparent via-violet-400/25
          to-transparent mt-16"
        />

      </div>
    </section>
  );
}
