import type { ReactNode } from "react";
import type { WindowId } from "@/types/portfolio";

type DockItem = {
  id: WindowId;
  label: string;
  icon: ReactNode;
};

type DockProps = {
  items: DockItem[];
  activeWindow: WindowId | null;
  openWindows: WindowId[];
  onOpen: (id: WindowId) => void;
};

export function Dock({ items, activeWindow, openWindows, onOpen }: DockProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-5">
      <div className="dock-shell pointer-events-auto flex max-w-full items-end gap-1 overflow-x-auto rounded-[30px] px-3 py-3 sm:gap-2 sm:px-4">
        {items.map((item) => {
          const isOpen = openWindows.includes(item.id);
          const isActive = activeWindow === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpen(item.id)}
              className="group flex min-w-[68px] shrink-0 flex-col items-center gap-1.5 rounded-[22px] px-2 py-1.5 transition duration-200 hover:-translate-y-1"
              aria-label={item.label}
            >
              <span
                className={`dock-icon flex h-14 w-14 items-center justify-center rounded-[18px] ${
                  isActive ? "ring-2 ring-white/65" : ""
                }`}
              >
                {item.icon}
              </span>
              <span className="text-[11px] font-medium text-slate-700">
                {item.label}
              </span>
              <span
                className={`h-1.5 w-1.5 rounded-full transition ${
                  isOpen ? "bg-slate-700" : "bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
