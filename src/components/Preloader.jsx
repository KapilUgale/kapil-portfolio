
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1300;

    const interval = setInterval(() => {
      const value = Math.min(
        100,
        Math.round(((Date.now() - start) / duration) * 100)
      );

      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);
        setTimeout(onComplete, 250);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] bg-[#0d0b16]
        flex flex-col items-center justify-center"
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 rounded-2xl
          bg-gradient-to-br from-violet-500/30
          to-blue-500/20 border border-violet-400/30
          flex items-center justify-center"
        >
          <span className="text-3xl font-bold">
            K<span className="text-violet-400">U</span>
          </span>
        </motion.div>

        <h2 className="mt-6 text-xl font-bold tracking-widest">
          KAPIL UGALE
        </h2>

        <p className="text-white/35 text-xs tracking-[.3em] mt-2">
          DEVELOPER PORTFOLIO
        </p>

        <div className="w-48 h-1 bg-white/10 rounded-full mt-10 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r
            from-violet-500 to-blue-500"
            animate={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-white/40 text-xs mt-3">
          {progress}%
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
