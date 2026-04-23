import type { ContactItem, Profile } from "@/types/portfolio";

type ContactWindowProps = {
  contact: ContactItem[];
  profile: Profile;
};

export function ContactWindow({ contact, profile }: ContactWindowProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="window-panel rounded-[28px] p-6">
        <p className="text-xs uppercase tracking-[0.26em] text-slate-500">
          Contato
        </p>
        <h3 className="mt-3 text-3xl font-semibold text-slate-900">
          Vamos conversar sobre Node.js, React e produto.
        </h3>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          {profile.availability}. Tenho interesse em desafios com foco em
          desenvolvimento full stack, integracao frontend-backend, APIs e
          experiencias web bem resolvidas.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/60 bg-white/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Email
            </p>
            <p className="mt-2 text-sm font-medium text-slate-800">
              {profile.email}
            </p>
          </div>
          <div className="rounded-2xl border border-white/60 bg-white/60 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Localizacao
            </p>
            <p className="mt-2 text-sm font-medium text-slate-800">
              {profile.location}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        {contact.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            className="window-panel block rounded-[24px] p-5 transition hover:bg-white/80"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              {item.label}
            </p>
            <p className="mt-2 text-base font-semibold text-slate-900">
              {item.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {item.description}
            </p>
          </a>
        ))}
      </section>
    </div>
  );
}
