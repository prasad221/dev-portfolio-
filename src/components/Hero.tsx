import Link from "next/link";
import { ArrowRight, FileText, Sparkles, Code2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-16 sm:py-24">
      <div className="flex flex-col items-start gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Fullstack Software Engineer & Architect</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Hi, I&apos;m <span className="text-blue-600">Prasad Gollu</span>. <br />
          I build high-scale systems & web apps.
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed">
          Specializing in scalable distributed platforms, automated real-time workflows, and modern web applications with Next.js, Python, and cloud infrastructure.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 shadow-sm shadow-blue-500/20 transition"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 text-slate-800 font-medium text-sm hover:bg-slate-200 transition"
          >
            <Code2 className="w-4 h-4 text-slate-500" />
            <span>Read Articles</span>
          </Link>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition"
          >
            <FileText className="w-4 h-4 text-slate-500" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
