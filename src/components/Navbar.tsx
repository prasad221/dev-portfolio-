import Link from "next/link";
import { Github, Linkedin, Mail, Terminal } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 hover:text-blue-600 transition">
          <Terminal className="w-5 h-5 text-blue-600" />
          <span>dev.portfolio</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/#projects" className="hover:text-blue-600 transition">
            Projects
          </Link>
          <Link href="/#skills" className="hover:text-blue-600 transition">
            Skills
          </Link>
          <Link href="/blog" className="hover:text-blue-600 transition">
            Blog
          </Link>
          <Link href="/#contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-500 hover:text-slate-900 transition rounded-full hover:bg-slate-100"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-500 hover:text-blue-600 transition rounded-full hover:bg-slate-100"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-900 text-white hover:bg-blue-600 transition"
          >
            <Mail className="w-3.5 h-3.5" />
            Hire Me
          </Link>
        </div>
      </div>
    </header>
  );
}
