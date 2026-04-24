import Link from "next/link";
import { fallbackPortfolioData } from "@/services/fallback-data";

export default function ResumePage() {
  const { profile, skills, projects } = fallbackPortfolioData;

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#0d1729_0%,#09111c_100%)] px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/30 backdrop-blur xl:p-10">
        <header className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-emerald-300">
              Resume Preview
            </p>
            <h1 className="mt-2 text-3xl font-semibold">{profile.name}</h1>
            <p className="mt-2 text-lg text-slate-300">{profile.role}</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              {profile.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-300/40 hover:bg-white/5"
            >
              Voltar ao desktop
            </Link>
            <a
              href="/curriculo-lucas-vm.txt"
              download
              className="rounded-full bg-emerald-300 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-200"
            >
              Baixar versao texto
            </a>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/4 p-5">
              <h2 className="text-lg font-semibold">Resumo profissional</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {profile.headline}. Atuo com desenvolvimento full stack em
                projetos que conectam interface, API e dados de forma direta,
                organizada e pronta para evoluir.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/4 p-5">
              <h2 className="text-lg font-semibold">Projetos em destaque</h2>
              <div className="mt-4 space-y-4">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-2xl border border-white/8 bg-slate-900/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-medium">{project.name}</h3>
                      <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs text-amber-200">
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {project.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/4 p-5">
              <h2 className="text-lg font-semibold">Competencias</h2>
              <div className="mt-4 space-y-4">
                {skills.map((group) => (
                  <div key={group.category}>
                    <p className="text-sm font-medium text-emerald-200">
                      {group.category}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {group.items.join(" | ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/4 p-5">
              <h2 className="text-lg font-semibold">Links</h2>
              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href="mailto:contato@lucasvm.dev">lucassas@outlook.com</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
