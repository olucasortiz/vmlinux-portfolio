import type { CSSProperties, ReactNode } from "react";

type WindowProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  zIndex: number;
  isMobile: boolean;
  desktopStyle: CSSProperties;
  isActive: boolean;
  onClose: () => void;
  onFocus: () => void;
};

export function Window({
  title,
  subtitle,
  children,
  zIndex,
  isMobile,
  desktopStyle,
  isActive,
  onClose,
  onFocus,
}: WindowProps) {
  const baseStyle = isMobile
    ? { zIndex }
    : { ...desktopStyle, zIndex, position: "absolute" as const };

  return (
    <section
      className={`animate-window mac-window fixed inset-x-3 top-[5.4rem] bottom-26 flex flex-col overflow-hidden rounded-[28px] ${
        isActive ? "mac-window-active" : ""
      }`}
      style={baseStyle}
      onMouseDown={onFocus}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/45 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onClose}
              className="h-3 w-3 rounded-full bg-[#ff5f57]"
              aria-label={`Fechar ${title}`}
            />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-slate-800">
              {title}
            </h2>
            <p className="truncate text-xs text-slate-500">{subtitle}</p>
          </div>
        </div>

        <span className="hidden rounded-full border border-white/60 bg-white/45 px-3 py-1 text-[11px] text-slate-600 sm:inline-flex">
          {isActive ? "Janela ativa" : "Em segundo plano"}
        </span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
        {children}
      </div>
    </section>
  );
}
