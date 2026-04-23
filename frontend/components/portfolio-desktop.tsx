"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { DesktopIcon } from "@/components/desktop-icon";
import { Dock } from "@/components/dock";
import { PersistentTerminal } from "@/components/persistent-terminal";
import { TopBar } from "@/components/top-bar";
import { Window } from "@/components/window";
import { AboutWindow } from "@/components/windows/about-window";
import { CertificatesWindow } from "@/components/windows/certificates-window";
import { ContactWindow } from "@/components/windows/contact-window";
import { JourneyWindow } from "@/components/windows/journey-window";
import { ProjectsWindow } from "@/components/windows/projects-window";
import { SkillsWindow } from "@/components/windows/skills-window";
import { fallbackPortfolioData } from "@/services/fallback-data";
import { loadPortfolioData } from "@/services/portfolio-api";
import type { DataSource, PortfolioData, WindowId } from "@/types/portfolio";

type WindowDefinition = {
  title: string;
  subtitle: string;
  desktopStyle: CSSProperties;
};

const windowDefinitions: Record<WindowId, WindowDefinition> = {
  about: {
    title: "Sobre",
    subtitle: "Resumo profissional e links principais",
    desktopStyle: { top: 110, left: 60, width: 860, height: 610 },
  },
  projects: {
    title: "Projetos",
    subtitle: "Portfolio full stack e interfaces conectadas a API",
    desktopStyle: { top: 132, left: 110, width: 980, height: 620 },
  },
  skills: {
    title: "Skills",
    subtitle: "Stack tecnica organizada por area",
    desktopStyle: { top: 138, left: 180, width: 760, height: 540 },
  },
  contact: {
    title: "Contato",
    subtitle: "Links, disponibilidade e contato profissional",
    desktopStyle: { top: 126, left: 140, width: 820, height: 500 },
  },
  certificates: {
    title: "Certificados",
    subtitle: "Formacoes e comprovacoes tecnicas",
    desktopStyle: { top: 120, left: 150, width: 860, height: 520 },
  },
  journey: {
    title: "Educacao e Experiencia",
    subtitle: "Trajetoria academica e pratica profissional",
    desktopStyle: { top: 114, left: 80, width: 960, height: 580 },
  },
};

function iconSvg(path: ReactNode, gradientId: string, colors: [string, string]) {
  return (
    <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="8" y1="8" x2="56" y2="56">
          <stop stopColor={colors[0]} />
          <stop offset="1" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="52" height="52" rx="16" fill={`url(#${gradientId})`} />
      {path}
    </svg>
  );
}

export function PortfolioDesktop() {
  const [data, setData] = useState<PortfolioData>(fallbackPortfolioData);
  const [dataSource, setDataSource] = useState<DataSource>("fallback");
  const [syncing, setSyncing] = useState(true);
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [activeWindow, setActiveWindow] = useState<WindowId | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadPortfolioData().then((response) => {
      if (cancelled) {
        return;
      }

      setData(response.data);
      setDataSource(response.source);
      setSyncing(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1024px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);
    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);

    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  function bringToFront(id: WindowId) {
    setOpenWindows((current) => {
      const next = current.filter((item) => item !== id);
      return [...next, id];
    });
    setActiveWindow(id);
  }

  function openWindow(id: WindowId) {
    bringToFront(id);
  }

  function closeWindow(id: WindowId) {
    setOpenWindows((current) => {
      const next = current.filter((item) => item !== id);
      setActiveWindow(next[next.length - 1] ?? null);
      return next;
    });
  }

  function downloadCv() {
    const link = document.createElement("a");
    link.href = "/cv-lucas-ortiz.pdf";
    link.download = "cv-lucas-ortiz.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function openGithubProfile() {
    window.open(
      "https://github.com/olucasortiz",
      "_blank",
      "noopener,noreferrer",
    );
  }

  const dockItems = useMemo(
    () => [
      {
        id: "about" as const,
        label: "Sobre",
        icon: iconSvg(
          <>
            <circle cx="23" cy="24" r="8" fill="white" fillOpacity="0.88" />
            <path
              d="M16 45c2.8-6.2 8.1-9.3 15.8-9.3 7.4 0 12.4 3.1 15.2 9.3"
              stroke="white"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>,
          "dock-about",
          ["#7c3aed", "#ec4899"],
        ),
      },
      {
        id: "projects" as const,
        label: "Projetos",
        icon: iconSvg(
          <>
            <rect x="18" y="18" width="28" height="10" rx="4" fill="white" fillOpacity="0.92" />
            <rect x="18" y="32" width="20" height="14" rx="4" fill="white" fillOpacity="0.74" />
            <rect x="40" y="32" width="10" height="14" rx="4" fill="white" fillOpacity="0.58" />
          </>,
          "dock-projects",
          ["#2563eb", "#06b6d4"],
        ),
      },
      {
        id: "skills" as const,
        label: "Skills",
        icon: iconSvg(
          <>
            <path
              d="M21 40V24m11 16V18m11 22V28"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="21" cy="22" r="4" fill="white" />
            <circle cx="32" cy="16" r="4" fill="white" fillOpacity="0.9" />
            <circle cx="43" cy="26" r="4" fill="white" fillOpacity="0.82" />
          </>,
          "dock-skills",
          ["#0f766e", "#14b8a6"],
        ),
      },
      {
        id: "contact" as const,
        label: "Contato",
        icon: iconSvg(
          <>
            <path
              d="M18 22h28v20H18z"
              stroke="white"
              strokeWidth="3.2"
              fill="white"
              fillOpacity="0.18"
            />
            <path
              d="m18 23 14 11 14-11"
              stroke="white"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>,
          "dock-contact",
          ["#f59e0b", "#fb7185"],
        ),
      },
      {
        id: "certificates" as const,
        label: "Certificados",
        icon: iconSvg(
          <>
            <rect x="18" y="18" width="28" height="20" rx="5" fill="white" fillOpacity="0.86" />
            <path d="m25 38 7 8 7-8" fill="white" fillOpacity="0.92" />
          </>,
          "dock-certs",
          ["#ea580c", "#f97316"],
        ),
      },
      {
        id: "journey" as const,
        label: "Educacao e Exp.",
        icon: iconSvg(
          <>
            <path
              d="M16 25 32 18l16 7-16 7-16-7Z"
              fill="white"
              fillOpacity="0.88"
            />
            <path d="M22 31v7c0 3 5 6 10 6s10-3 10-6v-7" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
          </>,
          "dock-journey",
          ["#4f46e5", "#818cf8"],
        ),
      },
    ],
    [],
  );

  function renderWindow(windowId: WindowId) {
    switch (windowId) {
      case "about":
        return <AboutWindow profile={data.profile} />;
      case "projects":
        return <ProjectsWindow projects={data.projects} />;
      case "skills":
        return <SkillsWindow skills={data.skills} />;
      case "contact":
        return <ContactWindow contact={data.contact} profile={data.profile} />;
      case "certificates":
        return <CertificatesWindow certificates={data.certificates} />;
      case "journey":
        return <JourneyWindow journey={data.journey} />;
    }
  }

  return (
    <main className="desktop-canvas relative min-h-screen overflow-hidden text-slate-800">
      <div className="desktop-wallpaper absolute inset-0" />
      <div className="desktop-noise absolute inset-0" />

      <TopBar name={data.profile.name} source={dataSource} syncing={syncing} />

      <section className="relative z-10 min-h-screen px-4 pb-28 pt-24 sm:px-6">
        <div className="desktop-stage relative min-h-[78vh] rounded-[34px] p-5 sm:p-6">
          <div className="grid min-h-[72vh] gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="desktop-workspace relative min-h-[520px] overflow-hidden rounded-[30px] border border-white/35 bg-white/8 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] sm:p-6">
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_220px]">
                <div className="window-panel rounded-[28px] p-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Portfolio
                  </p>
                  <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
                    {data.profile.name}
                  </h1>
                  <p className="mt-2 text-lg text-slate-700">{data.profile.role}</p>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600">
                    Foco em backend com Node.js e TypeScript, construindo APIs
                    organizadas e integracoes entre servicos. Experiencia com
                    React no frontend, PostgreSQL, Docker e projetos voltados a
                    produto.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/60 bg-white/55 px-3 py-1 text-xs text-slate-700">
                      Node.js
                    </span>
                    <span className="rounded-full border border-white/60 bg-white/55 px-3 py-1 text-xs text-slate-700">
                      TypeScript
                    </span>
                    <span className="rounded-full border border-white/60 bg-white/55 px-3 py-1 text-xs text-slate-700">
                      React
                    </span>
                    <span className="rounded-full border border-white/60 bg-white/55 px-3 py-1 text-xs text-slate-700">
                      PostgreSQL
                    </span>
                    <span className="rounded-full border border-white/60 bg-white/55 px-3 py-1 text-xs text-slate-700">
                      Docker
                    </span>
                  </div>

                  <div className="mt-8">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Atalhos do desktop
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <DesktopIcon
                        label="GitHub"
                        hint="Abrir perfil"
                        onClick={openGithubProfile}
                        icon={
                          <svg
                            viewBox="0 0 64 64"
                            className="h-9 w-9"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M32 16c-8.8 0-16 7-16 15.7 0 6.9 4.5 12.8 10.8 14.8.8.1 1.1-.3 1.1-.8v-2.8c-4.4.9-5.3-1.8-5.3-1.8-.7-1.8-1.8-2.3-1.8-2.3-1.5-1 .1-1 .1-1 1.7.1 2.6 1.7 2.6 1.7 1.5 2.5 4 1.8 5 .1.1-1.1.6-1.8 1.1-2.2-3.5-.4-7.2-1.7-7.2-7.5 0-1.7.6-3.1 1.7-4.2-.2-.4-.7-2 .1-4.1 0 0 1.4-.4 4.5 1.6 1.3-.4 2.7-.6 4.1-.6s2.8.2 4.1.6c3.1-2 4.5-1.6 4.5-1.6.8 2.1.3 3.7.1 4.1 1 1.1 1.7 2.5 1.7 4.2 0 5.8-3.7 7.1-7.3 7.5.6.5 1.1 1.4 1.1 2.9v4.2c0 .4.3.9 1.1.8C43.5 44.5 48 38.6 48 31.7 48 23 40.8 16 32 16Z"
                              fill="rgba(15,23,42,0.76)"
                            />
                          </svg>
                        }
                      />

                      <DesktopIcon
                        label="Curriculo"
                        hint="Download PDF"
                        onClick={downloadCv}
                        icon={
                          <svg
                            viewBox="0 0 64 64"
                            className="h-9 w-9"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M20 12h18l10 10v28c0 2.2-1.8 4-4 4H20c-2.2 0-4-1.8-4-4V16c0-2.2 1.8-4 4-4Z"
                              fill="rgba(255,255,255,0.82)"
                              stroke="rgba(71,85,105,0.45)"
                              strokeWidth="2"
                            />
                            <path
                              d="M38 12v10h10"
                              stroke="rgba(71,85,105,0.55)"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M24 32h16M24 38h16M24 44h10"
                              stroke="rgba(37,99,235,0.7)"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        }
                      />

                      <DesktopIcon
                        label="Certificados"
                        hint="Abrir janela"
                        onClick={() => openWindow("certificates")}
                        icon={
                          <svg
                            viewBox="0 0 64 64"
                            className="h-9 w-9"
                            fill="none"
                            aria-hidden="true"
                          >
                            <rect
                              x="16"
                              y="16"
                              width="32"
                              height="22"
                              rx="6"
                              fill="rgba(249,115,22,0.22)"
                              stroke="rgba(234,88,12,0.72)"
                              strokeWidth="2.4"
                            />
                            <path
                              d="m24 38 8 10 8-10"
                              fill="rgba(234,88,12,0.72)"
                            />
                          </svg>
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="window-panel rounded-[24px] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Status
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-800">
                      {syncing
                        ? "Sincronizando"
                        : dataSource === "api"
                          ? "API conectada"
                          : "Modo local"}
                    </p>
                  </div>

                  <div className="window-panel rounded-[24px] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Localizacao
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-800">
                      {data.profile.location}
                    </p>
                  </div>

                  <div className="window-panel rounded-[24px] p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Email
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-800">
                      {data.profile.email}
                    </p>
                  </div>
                </div>
              </div>

              {!openWindows.length ? (
                <div className="pointer-events-none absolute bottom-6 left-6 right-6 max-w-2xl rounded-[26px] border border-white/45 bg-white/20 p-5 backdrop-blur-md">
                  <p className="text-sm font-medium text-slate-700">
                    O dock abre as janelas sob demanda.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Explore projetos, skills, contato, certificados e a
                    trajetoria profissional sem transformar a tela em uma pagina
                    comum.
                  </p>
                </div>
              ) : null}

              {openWindows.map((windowId, index) => (
                <Window
                  key={windowId}
                  title={windowDefinitions[windowId].title}
                  subtitle={windowDefinitions[windowId].subtitle}
                  zIndex={60 + index}
                  isMobile={isMobile}
                  desktopStyle={windowDefinitions[windowId].desktopStyle}
                  isActive={activeWindow === windowId}
                  onClose={() => closeWindow(windowId)}
                  onFocus={() => bringToFront(windowId)}
                >
                  {renderWindow(windowId)}
                </Window>
              ))}
            </div>

            <div className="flex min-h-[420px] flex-col xl:justify-start">
              <PersistentTerminal
                profile={data.profile}
                projects={data.projects}
                contact={data.contact}
              />
            </div>
          </div>
        </div>
      </section>

      <Dock
        items={dockItems}
        activeWindow={activeWindow}
        openWindows={openWindows}
        onOpen={openWindow}
      />
    </main>
  );
}
