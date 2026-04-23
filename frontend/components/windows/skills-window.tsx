import type { IconType } from "react-icons";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFastify,
  SiGit,
  SiGithub,
  SiHtml5,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { SkillGroup } from "@/types/portfolio";

type SkillsWindowProps = {
  skills: SkillGroup[];
};

const skillIcons: Record<string, IconType> = {
  "Node.js": SiNodedotjs,
  TypeScript: SiTypescript,
  Fastify: SiFastify,
  Express: SiExpress,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  HTML: SiHtml5,
  CSS: SiCss,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  Docker: SiDocker,
  Git: SiGit,
  GitHub: SiGithub,
};

export function SkillsWindow({ skills }: SkillsWindowProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {skills.map((group, index) => (
        <section
          key={group.category}
          className="window-panel rounded-[26px] p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">
              {group.category}
            </h3>
            <span className="text-sm text-slate-500">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {group.items.map((item) => {
              const Icon = skillIcons[item];

              return (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/60 bg-white/60 px-4 py-3 transition hover:scale-[1.02] hover:bg-white"
                >
                  {Icon ? <Icon className="text-lg text-slate-700" /> : null}

                  <span className="text-sm font-medium text-slate-800">
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
