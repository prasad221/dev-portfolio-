import ProjectCard from "@/components/ProjectCard";
import { getAllProjects } from "@/lib/cms";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Projects | Prasad Gollu",
  description: "Explore all technical projects, systems, and open-source contributions.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="py-12 space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">All Projects</h1>
        <p className="text-slate-600 text-base mt-2">
          An inventory of platforms, tools, and experiments I&apos;ve built and shipped.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
