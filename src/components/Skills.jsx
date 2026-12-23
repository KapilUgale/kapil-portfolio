
import React from "react";
import { motion } from "motion/react";

// Technology data
const skillCategories = [
  {
    title: "Programming Languages",
    subtitle: "CORE LANGUAGES",
    skills: [
      { name: "Python", logo: "python" },
      { name: "Java", logo: "java" },
      { name: "C", logo: "c" },
      { name: "C++", logo: "cplusplus" },
      { name: "JavaScript", logo: "javascript" },
      { name: "SQL", logo: "mysql" },
    ],
  },
  {
    title: "Frontend Development",
    subtitle: "USER INTERFACE",
    skills: [
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css3" },
      { name: "React.js", logo: "react" },
      { name: "Tailwind CSS", logo: "tailwindcss" },
      { name: "Bootstrap", logo: "bootstrap" },
      { name: "Vite", logo: "vite" },
    ],
  },
  {
    title: "Backend Development",
    subtitle: "SERVER SIDE",
    skills: [
      { name: "Flask", logo: "flask" },
      { name: "Python", logo: "python" },
      { name: "REST API", logo: "fastapi" },
    ],
  },
  {
    title: "Database Management",
    subtitle: "DATA STORAGE",
    skills: [
      { name: "MySQL", logo: "mysql" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "MongoDB", logo: "mongodb" },
    ],
  },
  {
    title: "AI & Data Science",
    subtitle: "INTELLIGENT SYSTEMS",
    skills: [
      { name: "OpenAI", logo: "openai" },
      { name: "NumPy", logo: "numpy" },
      { name: "Pandas", logo: "pandas" },
      { name: "Matplotlib", logo: "plotly" },
      { name: "FAISS", logo: "meta" },
      { name: "RAG", logo: "langchain" },
    ],
  },
  {
    title: "Tools & Technologies",
    subtitle: "DEVELOPMENT TOOLS",
    skills: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "VS Code", logo: "visualstudiocode" },
      { name: "Postman", logo: "postman" },
      { name: "IPFS", logo: "ipfs" },
      { name: "Solidity", logo: "solidity" },
      { name: "Google Colab", logo: "googlecolab" },
      { name: "TensorFlow", logo: "tensorflow" },
    ],
  },
];

// Technology logo component
function TechLogo({ logo, name }) {
  const [imageFailed, setImageFailed] = React.useState(false);

  return (
    <div className="w-8 h-8 flex items-center justify-center">

      {!imageFailed ? (
        <img
          src={`https://cdn.simpleicons.org/${logo}`}
          alt={`${name} logo`}
          className="w-5 h-5 object-contain opacity-80
          group-hover:opacity-100 transition-opacity duration-300"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="text-base font-bold text-violet-300">
          {name.slice(0, 2)}
        </span>
      )}

    </div>
  );
}

// Individual skill card
function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.04,
      }}
      whileHover={{
        y: -3,
        scale: 1.025,
      }}
      className="group flex flex-col items-center
      justify-center gap-1.5
      rounded-lg border border-white/[0.06]
      bg-white/[0.025] p-2
      hover:border-violet-400/35
      hover:bg-violet-500/[0.06]
      transition-all duration-300"
    >

      <TechLogo logo={skill.logo} name={skill.name} />

      <span className="text-[10px] sm:text-xs
        text-white/60 group-hover:text-white
        text-center transition-colors">
        {skill.name}
      </span>

    </motion.div>
  );
}

// Category card
function SkillCategory({ category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
      }}
      whileHover={{ y: -2 }}
      className="glass rounded-xl
      p-4 md:p-5
      border border-white/[0.06]
      hover:border-violet-400/25
      hover:shadow-[0_8px_30px_rgba(139,92,246,0.06)]
      transition-all duration-300"
    >

      {/* Category heading */}

      <div className="flex items-center gap-3 mb-4">

        <div className="w-1 h-8 rounded-full
          bg-gradient-to-b from-violet-400 to-blue-500" />

        <div>
          <h3 className="text-base md:text-lg
            font-bold text-white">
            {category.title}
          </h3>

          <p className="mono text-[8px]
            tracking-[.2em] text-violet-300 mt-0.5">
            {category.subtitle}
          </p>
        </div>

      </div>

      {/* Technology grid */}

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">

        {category.skills.map((skill, skillIndex) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            index={skillIndex}
          />
        ))}

      </div>

    </motion.div>
  );
}

// Main Skills section
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-6 md:py-8 overflow-hidden"
    >

      {/* Ambient background */}

      <div className="absolute w-80 h-80
        bg-violet-600/10 blur-[130px]
        top-10 right-[-150px]
        pointer-events-none" />

      <div className="absolute w-80 h-80
        bg-blue-600/10 blur-[130px]
        bottom-10 left-[-150px]
        pointer-events-none" />

      <div className="section-wrap relative z-10">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >

          <div className="flex items-center gap-3">

            <span className="w-8 h-[2px] bg-violet-400" />

            <p className="mono text-[10px]
              tracking-[.25em] text-violet-300">
              02 / MY TOOLKIT
            </p>

          </div>

          <div className="flex flex-wrap
            justify-between items-end gap-3 mt-4">

            <h2 className="text-3xl md:text-5xl
              font-bold tracking-tight">
              Technologies I{" "}
              <span className="gradient-text">
                work with.
              </span>
            </h2>

            <span className="text-white/35 text-xs">
              Skills & technologies
            </span>

          </div>

          <p className="text-white/40 mt-3
            max-w-xl text-sm leading-6">
            A collection of technologies and tools I use to
            build modern web applications, intelligent systems,
            and scalable digital experiences.
          </p>

        </motion.div>

        {/* Category grid */}

        <div className="grid md:grid-cols-2
          gap-4 mt-6">

          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.title}
              category={category}
              index={index}
            />
          ))}

        </div>

        {/* Bottom message */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-5 text-center"
        >

          <p className="text-white/30 text-xs
            tracking-wide">
            ALWAYS LEARNING • ALWAYS BUILDING • ALWAYS IMPROVING
          </p>

        </motion.div>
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
