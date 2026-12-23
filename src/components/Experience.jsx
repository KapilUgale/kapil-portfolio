
import { motion } from "motion/react";

const education = [
  {
    year: "2023 – 2026",
    degree: "Bachelor's Degree in Computer Engineering",
    institution: "Smt. Indira Gandhi College of Engineering",
    university: "University of Mumbai",
    description:
      "Successfully completed a Bachelor's degree in Computer Engineering with a strong foundation in technical concepts, analytical thinking, and problem-solving. Gained practical knowledge through academic projects, hands-on assignments, and coursework in relevant technologies and core subjects.",
    status: "Completed",
  },
  {
    year: "2020 – 2023",
    degree: "Diploma in Computer Engineering",
    institution: "Govt. Polytechnic, Nagpur",
    university: "All India Council for Technical Education (AICTE)",
    description:
      "Successfully completed a Diploma in Computer Engineering, building a strong foundation in programming, computer fundamentals, database management, software development, and problem-solving. Gained practical technical knowledge through academic projects and hands-on coursework.",
    status: "Completed",
  },
];

const experience = [
  {
    year: "1)",
    role: "Data Science Intern",
    company: "Simsoft Technologies",
    description:
      "Worked as a Data Science Intern, using Python for data cleaning, preprocessing, exploratory data analysis, and visualization. Gained hands-on experience in data handling, statistical analysis, and machine learning fundamentals to derive meaningful insights from datasets.",
    type: "Internship",
  },
  {
    year: "2)",
    role: "C++ Intern",
    company: "Sanicon Web Hosting Pvt. Ltd.",
    description:
      "Worked as a C++ Intern, gaining hands-on experience in programming, object-oriented concepts, data structures, and problem-solving. Developed and practiced coding solutions while strengthening logical thinking and software development skills using C++.",
    type: "Internship",
  },
];

function GraduationIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c3 2.5 9 2.5 12 0v-5" />
      <path d="M22 10v6" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18M10 12v2h4v-2" />
    </svg>
  );
}

function Timeline({ items, type }) {
  const isEducation = type === "education";

  return (
    <div className="relative mt-10">
      {/* Timeline connecting line */}
      <div
        className={`absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b ${
          isEducation
            ? "from-violet-400 via-violet-500/30"
            : "from-blue-400 via-blue-500/30"
        } to-transparent`}
      />

      <div className="space-y-8">
        {items.map((item, index) => (
          <motion.div
            key={`${type}-${index}`}
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative pl-16"
          >
            {/* Timeline icon */}
            <div
              className={`absolute left-0 top-5 w-10 h-10 rounded-full ${
                isEducation
                  ? "bg-[#171326] border-violet-400/50 text-violet-300"
                  : "bg-[#101a2b] border-blue-400/50 text-blue-300"
              } border flex items-center justify-center z-10 shadow-[0_0_25px_rgba(139,92,246,.2)]`}
            >
              {isEducation ? (
                <GraduationIcon />
              ) : (
                <BriefcaseIcon />
              )}
            </div>

            {/* Timeline card */}
            <div
              className={`glass rounded-2xl p-6 md:p-8 border border-white/10 transition duration-300 ${
                isEducation
                  ? "hover:border-violet-400/40"
                  : "hover:border-blue-400/40"
              }`}
            >
              <div className="flex flex-wrap justify-between gap-3 items-center">
                <span
                  className={`mono text-xs ${
                    isEducation ? "text-violet-300" : "text-blue-300"
                  }`}
                >
                  {item.year}
                </span>

                <span
                  className={`text-[10px] tracking-wider uppercase px-3 py-2 rounded-full border ${
                    isEducation
                      ? "bg-violet-500/10 text-violet-300 border-violet-400/20"
                      : "bg-blue-500/10 text-blue-300 border-blue-400/20"
                  }`}
                >
                  {isEducation ? item.status : item.type}
                </span>
              </div>

              <h4 className="text-xl md:text-2xl font-bold mt-5">
                {isEducation ? item.degree : item.role}
              </h4>

              <p className="text-white/65 mt-2">
                {isEducation ? item.institution : item.company}
              </p>

              {isEducation && (
                <p className="text-white/40 text-sm mt-1">
                  {item.university}
                </p>
              )}

              <p className="text-white/40 text-sm leading-relaxed mt-5">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-white/[.02] border-y border-white/5 py-28 md:py-32 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute w-96 h-96 bg-violet-600/10 blur-[150px] top-20 left-[-150px]" />

      <div className="section-wrap relative">

        {/* SECTION HEADER */}
        <p className="mono text-xs tracking-[.25em] text-violet-300">
          04 / MY JOURNEY
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mt-6">
          My journey<span className="gradient-text">.</span>
        </h2>

        <p className="text-white/40 mt-5 max-w-xl leading-relaxed">
          My professional experience and academic background,
          building the foundation for my career in technology.
        </p>

        {/* ================================= */}
        {/* PROFESSIONAL EXPERIENCE - FIRST */}
        {/* ================================= */}

        <div className="mt-16">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-400/20 text-blue-300 flex items-center justify-center">
              <BriefcaseIcon />
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                Professional Experience
              </h3>

              <p className="mono text-[10px] text-white/35 tracking-widest mt-1">
                MY PROFESSIONAL JOURNEY
              </p>
            </div>
          </div>

          <Timeline items={experience} type="experience" />

        </div>

        {/* ================================= */}
        {/* EDUCATION - BELOW EXPERIENCE */}
        {/* ================================= */}

        <div className="mt-20 pt-16 border-t border-white/10">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-500/15 border border-violet-400/20 text-violet-300 flex items-center justify-center">
              <GraduationIcon />
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                Education
              </h3>

              <p className="mono text-[10px] text-white/35 tracking-widest mt-1">
                MY ACADEMIC BACKGROUND
              </p>
            </div>
          </div>

          <Timeline items={education} type="education" />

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
    </section>
  );
}
