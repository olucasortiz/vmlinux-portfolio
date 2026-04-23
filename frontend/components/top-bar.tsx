"use client";

import { useEffect, useState } from "react";
import type { DataSource } from "@/types/portfolio";

type TopBarProps = {
  name: string;
  source: DataSource;
  syncing: boolean;
};

export function TopBar({ name, source, syncing }: TopBarProps) {
  const [clock, setClock] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short",
      day: "2-digit",
      month: "short",
    });

    const updateClock = () => setClock(formatter.format(new Date()));
    updateClock();

    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const status = syncing
    ? "Sincronizando"
    : source === "api"
      ? "API local conectada"
      : "Modo portfolio local";

  return (
    <header className="topbar-shell fixed inset-x-3 top-3 z-50 rounded-2xl px-4 py-3 sm:inset-x-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">
              macOS portfolio vm
            </p>
            <p className="text-sm font-medium text-slate-800">{name}</p>
          </div>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <span className="rounded-full border border-white/55 bg-white/40 px-3 py-1 text-xs text-slate-700 shadow-sm">
            {status}
          </span>
          <span className="font-mono text-sm text-slate-700">{clock}</span>
        </div>

        <div className="sm:hidden">
          <span className="font-mono text-xs text-slate-700">{clock}</span>
        </div>
      </div>
    </header>
  );
}
