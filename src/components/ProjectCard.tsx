import Link from "next/link";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { ProjectMetadata } from "@/lib/cms";

export default function ProjectCard({ project }: { project: ProjectMetadata }) {
  return (
    <div className="group relative flex flex-col justify-between p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition">
      <div>
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
            {project.date}
          </span>
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-800 transition p-1"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-600 transition p-1"
                aria-label="Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <Link href={`/projects/${project.slug}`} className="block group-hover:text-blue-600 transition">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 flex items-center gap-1.5">
            <span>{project.title}</span>
            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
          </h3>
        </Link>

        <p className="text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
