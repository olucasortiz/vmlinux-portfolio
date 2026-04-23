import Link from "next/link";
import type { Profile } from "@/types/portfolio";

type ResumeWindowProps = {
  profile: Profile;
};

export function ResumeWindow({ profile }: ResumeWindowProps) {
  return (
    <div className="space-y-5">
      <section className="rounded-[26px] border border-white/8 bg-white/5 p-5">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-200">
          Resume
        </p>
        <h3 className="mt-3 text-2xl font-semibold text-slate-100">
          Curriculo pronto para visualizacao rapida
        </h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Abri uma pagina dedicada com resumo profissional, projetos e stack
          principal para facilitar envio em processos seletivos.
        </p>
      </section>

      <div className="grid gap-3">
        <Link
          href={profile.resumeUrl}
          className="rounded-full bg-emerald-300 px-4 py-3 text-center text-sm font-medium text-slate-950 transition hover:bg-emerald-200"
        >
          Visualizar curriculo
        </Link>
        <a
          href="/curriculo-lucas-vm.txt"
          download
          className="rounded-full border border-white/12 px-4 py-3 text-center text-sm text-slate-200 transition hover:bg-white/6"
        >
          Baixar versao texto
        </a>
      </div>
    </div>
  );
}
