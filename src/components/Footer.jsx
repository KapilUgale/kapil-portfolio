
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-wrap flex flex-wrap items-center justify-between gap-5">
        <a href="#home" className="text-lg font-bold">
          KU<span className="text-violet-400">.</span>
        </a>
        <p className="text-white/35 text-xs mono">
          © {new Date().getFullYear()} KAPIL UGALE. ALL RIGHTS RESERVED.
        </p>
        <a href="#home" className="flex items-center gap-2 text-sm text-white/55 hover:text-white">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}
