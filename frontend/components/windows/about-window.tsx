import type { Profile } from "@/types/portfolio";

type AboutWindowProps = {
  profile: Profile;
};

export function AboutWindow({ profile }: AboutWindowProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="space-y-5">
        <div className="window-panel rounded-[26px] p-6">
          <p className="text-xs uppercase tracking-[0.26em] text-slate-500">
            Sobre
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            {profile.name}
          </h3>
          <p className="mt-2 text-lg text-slate-700">{profile.role}</p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {profile.summary}
          </p>
        </div>

        <div className="window-panel rounded-[26px] p-6">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Foco profissional
          </h4>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {profile.focusAreas.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/60 bg-white/55 px-4 py-3 text-sm text-slate-700 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="space-y-5">
        <div className="window-panel rounded-[26px] p-6">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Resumo rapido
          </h4>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">
                Cargo alvo
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {profile.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">
                Localizacao
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {profile.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">
                Email
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {profile.email}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">
                Disponibilidade
              </dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {profile.availability}
              </dd>
            </div>
          </dl>
        </div>

        <div className="window-panel rounded-[26px] p-6">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Links principais
          </h4>
          <div className="mt-4 space-y-3">
            {profile.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/55 px-4 py-3 text-sm text-slate-700 transition hover:bg-white/75"
              >
                <span>{link.label}</span>
                <span className="text-slate-500">abrir</span>
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
