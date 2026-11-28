import { getProjectBySlug, getAllProjects } from "@/lib/cms";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Calendar } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Projects`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-12 max-w-3xl mx-auto">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Projects</span>
      </Link>

      <header className="border-b border-slate-200 pb-8 mb-8">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-3">
          <Calendar className="w-3.5 h-3.5" />
          <span>{project.date}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="text-lg text-slate-600 mt-4 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 mt-6">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium text-xs hover:bg-blue-700 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Visit Live Demo</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium text-xs hover:bg-slate-50 transition"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </a>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Render Markdown HTML content */}
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: project.contentHtml }}
      />
    </article>
  );
}
