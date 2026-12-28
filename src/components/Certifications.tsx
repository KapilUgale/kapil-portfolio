
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  Award,
  ExternalLink,
  Eye,
  X,
  CalendarDays,
  ShieldCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { certifications } from "../data/certifications";

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<(typeof certifications)[number] | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollCertificates = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -370 : 370,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="certifications"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background effects */}

      <div className="absolute top-20 left-0 w-72 h-72 bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-10 right-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 mb-5">
            <Sparkles size={14} className="text-violet-400" />

            <span className="text-xs font-medium tracking-wider text-violet-300 uppercase">
              Learning & Achievements
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Certifications
            <span className="text-violet-400"> & Achievements</span>
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-sm md:text-base leading-7 text-white/50">
            A collection of certifications and learning experiences
            reflecting my commitment to continuous learning,
            technical growth and professional development.
          </p>
        </motion.div>

        {/* Certificate count */}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-10"
        >
          <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/10 bg-white/[0.03]">
            <Award className="text-violet-400" size={22} />

            <div>
              <p className="text-xl font-bold text-white">
                {certifications.length}
              </p>

              <p className="text-[10px] text-white/45">
                Certifications
              </p>
            </div>
          </div>
        </motion.div>

        {/* Carousel controls */}

        <div className="flex justify-end items-center gap-3 mb-5">
          <span className="text-xs text-white/40 mr-auto">
            Scroll to explore certificates
          </span>

          <button
            type="button"
            onClick={() => scrollCertificates("left")}
            aria-label="Scroll certificates left"
            className="w-11 h-11 rounded-full flex items-center justify-center border border-white/10 bg-white/[0.04] text-white hover:bg-violet-600 hover:border-violet-500 transition-all duration-300"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scrollCertificates("right")}
            aria-label="Scroll certificates right"
            className="w-11 h-11 rounded-full flex items-center justify-center border border-white/10 bg-white/[0.04] text-white hover:bg-violet-600 hover:border-violet-500 transition-all duration-300"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Horizontal certificate carousel */}

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {certifications.map((certificate, index) => (
            <motion.article
              key={certificate.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -7 }}
              className="group relative w-[85vw] sm:w-[340px] shrink-0 snap-start rounded-2xl overflow-hidden border border-white/10 bg-white/[0.035] backdrop-blur-xl hover:border-violet-400/40 transition-colors duration-300"
            >

              {/* Certificate image */}

              <button
                type="button"
                onClick={() => setSelectedCertificate(certificate)}
                aria-label={`Preview ${certificate.title}`}
                className="relative block w-full aspect-[16/10] overflow-hidden bg-white/[0.04] cursor-pointer"
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  loading="lazy"
                  className="w-full h-full object-contain p-3 transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 bg-violet-600 text-white rounded-full p-4 shadow-xl">
                    <Eye size={22} />
                  </div>
                </div>

                {/* Category */}

                <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-[10px] font-semibold bg-black/70 backdrop-blur-md text-violet-200 border border-white/10">
                  {certificate.category}
                </span>
              </button>

              {/* Card information */}

              <div className="p-5">

                <div className="flex items-start gap-3 mb-3">
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                    <Award size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-6 text-white group-hover:text-violet-300 transition-colors">
                      {certificate.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-white/50 mb-3">
                  {certificate.organization}
                </p>

                <p className="text-xs leading-6 text-white/55 min-h-[72px]">
                  {certificate.description}
                </p>

                {certificate.date && (
                  <div className="flex items-center gap-2 text-[11px] text-white/40 mt-3">
                    <CalendarDays size={13} />
                    {certificate.date}
                  </div>
                )}

                <div className="border-t border-white/10 mt-5 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-300 text-xs font-semibold hover:bg-violet-600 hover:text-white transition-all duration-300"
                  >
                    <Eye size={15} />
                    View Certificate
                    <ExternalLink size={13} />
                  </button>
                </div>

              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom message */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-3 text-xs text-white/40">
            <ShieldCheck size={17} className="text-emerald-400" />
            Continuously learning and building new skills.
          </div>
        </motion.div>

      </div>

      {/* Certificate preview modal */}

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[150] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#11101a] p-4 md:p-6"
            >

              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-violet-600 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="mb-5 pr-12">
                <h3 className="text-lg md:text-xl font-bold text-white">
                  {selectedCertificate.title}
                </h3>

                <p className="text-xs text-white/50 mt-2">
                  {selectedCertificate.organization}
                </p>
              </div>

              <div className="rounded-xl overflow-hidden bg-white/[0.04] border border-white/10">
                <img
                  src={selectedCertificate.image}
                  alt={`${selectedCertificate.title} full certificate`}
                  className="w-full max-h-[65vh] object-contain"
                />
              </div>

              {selectedCertificate.credentialUrl && (
                <a
                  href={selectedCertificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors"
                >
                  <ExternalLink size={15} />
                  Verify Credential
                </a>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
