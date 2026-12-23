
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [light, setLight] = useState(() => {
    return document.documentElement.classList.contains("light-theme");
  });

  useEffect(() => {
    document.documentElement.classList.toggle(
      "light-theme",
      light
    );
  }, [light]);

  return (
    <motion.button
      whileHover={{ scale: 1.08, rotate: 8 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setLight(prev => !prev)}
      aria-label="Toggle light and dark theme"
      className="fixed bottom-6 left-6 z-[90]
      w-12 h-12 rounded-xl
      bg-white/10 backdrop-blur-xl
      border border-white/10
      text-violet-300
      flex items-center justify-center"
    >
      {light ? <Moon size={20} /> : <Sun size={20} />}
    </motion.button>
  );
}
