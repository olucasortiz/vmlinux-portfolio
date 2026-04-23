import type { ReactNode } from "react";

type DesktopIconProps = {
  label: string;
  hint?: string;
  icon: ReactNode;
  onClick: () => void;
};

export function DesktopIcon({
  label,
  hint,
  icon,
  onClick,
}: DesktopIconProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full max-w-[120px] flex-col items-center gap-2 rounded-3xl border border-transparent px-3 py-3 text-center transition hover:border-white/20 hover:bg-white/15"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-[22px] border border-white/30 bg-[linear-gradient(180deg,rgba(255,255,255,0.34),rgba(255,255,255,0.12))] shadow-[0_12px_24px_rgba(148,163,184,0.18)] transition duration-200 group-hover:scale-[1.05] group-hover:bg-white/30">
        {icon}
      </span>
      <span className="space-y-1">
        <span className="block text-sm font-medium text-slate-800">{label}</span>
        {hint ? (
          <span className="block text-[11px] leading-5 text-slate-500">
            {hint}
          </span>
        ) : null}
      </span>
    </button>
  );
}
