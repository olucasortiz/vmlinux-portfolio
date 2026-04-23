import type { Project } from "@/types/portfolio";

type ProjectsWindowProps = {
  projects: Project[];
};

export function ProjectsWindow({ projects }: ProjectsWindowProps) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {projects.map((project) => (
        <article key={project.id} className="window-panel rounded-[28px] p-5">
          <div
            className="h-44 rounded-[22px] border border-white/40 shadow-inner"
            style={{ background: project.cover }}
          />

          <div className="mt-5 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-slate-900">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {project.description}
              </p>
            </div>
            <span className="rounded-full border border-white/70 bg-white/60 px-3 py-1 text-xs text-slate-700">
              {project.status}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/60 bg-white/60 px-3 py-1 text-xs text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            {project.highlights.map((highlight) => (
              <p key={highlight} className="text-sm leading-6 text-slate-600">
                {highlight}
              </p>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 bg-white/85 px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-white"
            >
              Repositorio
            </a>
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-300 bg-white/85 px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-white"
              >
                Entrar na aplicacao
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
