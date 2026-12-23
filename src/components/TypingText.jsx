
import { useEffect, useState } from "react";

const words = [
  "Software Developer",
  "Full-Stack Developer",
  "AI Enthusiast",
  "Problem Solver"
];

export default function TypingText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];

    const delay = deleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.substring(0, text.length + 1));

        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        setText(current.substring(0, text.length - 1));

        if (text.length <= 1) {
          setDeleting(false);
          setWordIndex(index => (index + 1) % words.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return (
    <span className="gradient-text">
      {text}
      <span className="typing-cursor">|</span>
    </span>
  );
}
