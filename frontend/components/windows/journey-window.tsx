import type { JourneySection } from "@/types/portfolio";

type JourneyWindowProps = {
  journey: JourneySection[];
};

export function JourneyWindow({ journey }: JourneyWindowProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {journey.map((section) => (
        <section key={section.title} className="window-panel rounded-[28px] p-6">
          <h3 className="text-lg font-semibold text-slate-900">{section.title}</h3>

          <div className="mt-5 space-y-5">
            {section.items.map((item) => (
              <article
                key={item.id}
                className="relative rounded-[22px] border border-white/60 bg-white/60 p-5"
              >
                <span className="absolute left-0 top-5 h-12 w-1 rounded-full bg-slate-400" />
                <div className="pl-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    {item.period}
                  </p>
                  <h4 className="mt-2 text-base font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.organization}
                  </p>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
