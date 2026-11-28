import { Layers, Database, Cloud, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Backend & Systems",
    icon: Terminal,
    skills: ["Python", "FastAPI", "Django", "Node.js", "TypeScript", "REST & GraphQL"],
  },
  {
    title: "Frontend & UI",
    icon: Layers,
    skills: ["Next.js (App Router)", "React", "Tailwind CSS", "TypeScript", "HTML5/CSS3"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["Docker", "Kubernetes", "Vercel", "CI/CD Pipelines", "Git Workflow", "Cron Schedulers"],
  },
  {
    title: "Databases & Tools",
    icon: Database,
    skills: ["PostgreSQL", "Redis", "SQLite", "Prisma ORM", "Linux/macOS Shell", "Kafka/MQ"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-12 border-t border-slate-100">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Technical Arsenal</h2>
        <p className="text-slate-500 text-sm mt-1">Core technologies and frameworks I use on a daily basis.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((cat) => {
          const IconComponent = cat.icon;
          return (
            <div
              key={cat.title}
              className="p-5 rounded-xl border border-slate-200/80 bg-white hover:border-blue-200 hover:shadow-sm transition"
            >
              <div className="flex items-center gap-2.5 mb-4 text-blue-600 font-semibold text-sm">
                <IconComponent className="w-4 h-4" />
                <span>{cat.title}</span>
              </div>
              <ul className="space-y-2">
                {cat.skills.map((skill) => (
                  <li key={skill} className="text-xs font-medium text-slate-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
