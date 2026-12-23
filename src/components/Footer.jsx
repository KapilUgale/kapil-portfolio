
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-wrap flex flex-wrap items-center justify-between gap-5">
        <a href="#home" className="group" aria-label="Kapil Ugale home">
          <span
            className="relative flex h-10 w-10 items-center justify-center
            rounded-xl border border-violet-400/20
            bg-gradient-to-br from-violet-500/20 to-blue-500/20
            shadow-[0_0_25px_rgba(139,92,246,0.08)]"
          >
            <span className="text-sm font-bold tracking-tight">
              K<span className="text-violet-400">U</span>
            </span>
            <span className="absolute inset-0 rounded-xl bg-violet-500/10 blur-xl opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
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
