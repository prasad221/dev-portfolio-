import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
import { getAllProjects, getAllPosts } from "@/lib/cms";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export default function HomePage() {
  const allProjects = getAllProjects();
  const featuredProjects = allProjects.slice(0, 4);
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <div className="space-y-16">
      <Hero />

      <Skills />

      {/* Featured Projects Section */}
      <section id="projects" className="py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Featured Projects</h2>
            <p className="text-slate-500 text-sm mt-1">Highlighted production systems, tools, and SaaS experiments.</p>
          </div>
          <Link
            href="/projects"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-8 border-t border-slate-100">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Recent Writing</h2>
            <p className="text-slate-500 text-sm mt-1">Thoughts on software architecture, tooling, and system design.</p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 border-t border-slate-100">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl">
          <div>
            <span className="text-blue-400 font-semibold text-xs uppercase tracking-wider">Let&apos;s Connect</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">Have an exciting project or role?</h3>
            <p className="text-slate-300 text-sm mt-2 max-w-lg leading-relaxed">
              I am open to engineering consultations, high-scale architecture discussions, or fullstack roles. Let&apos;s talk!
            </p>
          </div>
          <a
            href="mailto:contact@prasadgollu.dev"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 transition shadow-lg shadow-blue-600/30 whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            <span>Send Message</span>
          </a>
        </div>
      </section>
    </div>
  );
}
