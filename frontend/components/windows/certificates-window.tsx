import type { Certificate } from "@/types/portfolio";

type CertificatesWindowProps = {
  certificates: Certificate[];
};

export function CertificatesWindow({
  certificates,
}: CertificatesWindowProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {certificates.map((certificate) => (
        <article key={certificate.id} className="window-panel rounded-[26px] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            {certificate.category}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">
            {certificate.name}
          </h3>
          <p className="mt-2 text-sm text-slate-600">{certificate.issuer}</p>
          <p className="mt-1 text-sm text-slate-500">
            Emitido em {certificate.issueDate}
          </p>

          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex rounded-full border border-slate-300 bg-white/75 px-4 py-2 text-sm text-slate-800 transition hover:bg-white"
          >
            Ver certificado
          </a>
        </article>
      ))}
    </div>
  );
}
