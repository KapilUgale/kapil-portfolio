
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X, ExternalLink } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const projects = [
  {
    ...portfolioData.projects[0],
    number: "01",
    category: "AI & FULL STACK",
    image: "/projects/lawgyan.png",
    details:
      "LawGyan is designed to make legal information easier to explore through an AI-powered conversational interface and document analysis.",
    gradient: "from-violet-600/40 to-blue-600/10"
  },
  {
    ...portfolioData.projects[1],
    number: "02",
    category: "WEB APPLICATION",
    image: "/projects/cloudstorage.png",
    details:
      "A decentralized file management platform that combines IPFS storage with blockchain-based metadata tracking.",
    gradient: "from-blue-600/40 to-cyan-500/10"
  },
  {
    ...portfolioData.projects[2],
    number: "03",
    category: "DASHBOARD",
    image: "/projects/storehub.png",
    details:
      "A business management dashboard for inventory, billing, GST invoices, suppliers, expenses and sales reporting.",
    gradient: "from-fuchsia-600/40 to-violet-500/10"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filters = [
    "All",
    "AI & FULL STACK",
    "WEB APPLICATION",
    "DASHBOARD"
  ];

  const filtered = projects.filter(project =>
    filter === "All" || project.category === filter
  );

  return (
    <section id="projects" className="section-wrap py-20 md:py-24">

      <p className="mono text-xs tracking-[.25em] text-violet-300">
        03 / SELECTED WORK
      </p>

      <div className="flex flex-wrap justify-between items-end gap-5 mt-6">
        <h2 className="text-4xl md:text-6xl font-bold">
          Project's I've <span className="gradient-text">built.</span>
        </h2>

        <span className="text-white/35 text-sm">
          Selected projects
        </span>
      </div>

      {/* Filters */}

      <div className="flex flex-wrap gap-2 mt-9">
        {filters.map(item => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full px-4 py-2 text-xs
            border transition ${
              filter === item
                ? "bg-violet-600 border-violet-500 text-white"
                : "border-white/10 bg-white/[0.03] text-white/55 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Project cards */}

      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.article
              layout
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -7 }}
              className="glass rounded-2xl overflow-hidden group"
            >
              <button
                onClick={() => setSelected(project)}
                className="w-full text-left"
                aria-label={`View ${project.name} details`}
              >
                <div className={`h-52 relative grid-bg
                  bg-gradient-to-br ${project.gradient}
                  flex items-center justify-center overflow-hidden`}>

                  <span className="absolute top-5 left-5 mono text-xs text-white/50">
                    PROJECT / {project.number}
                  </span>

                  <img
                    src={project.image}
                    alt={`${project.name} logo`}
                    loading="lazy"
                    className="w-36 h-36 object-contain
                    group-hover:scale-110 transition-transform duration-500"
                    onError={e => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <span className="absolute bottom-5 right-5 mono text-xs text-white/45">
                    VIEW PROJECT ↗
                  </span>
                </div>

                <div className="p-6">
                  <p className="mono text-[10px] text-violet-300 tracking-widest">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-bold mt-3">
                    {project.name}
                  </h3>

                  <p className="text-white/45 text-sm leading-6 mt-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.technologies.slice(0, 5).map(tech => (
                      <span
                        key={tech}
                        className="text-[10px] px-2.5 py-1.5
                        rounded-lg bg-white/[0.05] text-white/55"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between
                    mt-6 pt-4 border-t border-white/10">
                    <span className="text-sm text-violet-300">
                      Explore project
                    </span>
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project modal */}

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[150]
            bg-black/75 backdrop-blur-md
            flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={e => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="glass w-full max-w-xl
              max-h-[85vh] overflow-y-auto rounded-2xl p-6 md:p-8"
            >
              <div className="flex justify-between items-start">
                <p className="mono text-xs text-violet-300">
                  PROJECT / {selected.number}
                </p>

                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-lg hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mt-5">
                {selected.name}
              </h3>

              <p className="text-white/55 text-sm leading-7 mt-4">
                {selected.details}
              </p>

              <h4 className="text-sm font-semibold mt-7">
                Technologies used
              </h4>

              <div className="flex flex-wrap gap-2 mt-3">
                {selected.technologies.map(tech => (
                  <span
                    key={tech}
                    className="px-3 py-2 rounded-lg
                    bg-violet-500/10 border border-violet-400/10
                    text-xs text-violet-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={selected.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center justify-center
                gap-3 rounded-xl bg-violet-600
                hover:bg-violet-500 p-4 text-sm font-semibold"
              >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.15 3.17 1.55.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.1-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.02.76 2.06v3.04c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                View source code
                <ExternalLink size={15} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        className="h-px bg-gradient-to-r
        from-transparent via-violet-400/25
        to-transparent mt-16"
      />
    </section>
  );
}
