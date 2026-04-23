"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ContactItem, Profile, Project } from "@/types/portfolio";

type TerminalLine = {
  id: number;
  type: "system" | "command" | "output" | "error" | "link";
  value: string;
  href?: string;
};

type PersistentTerminalProps = {
  profile: Profile;
  projects: Project[];
  contact: ContactItem[];
};

function createInitialLines(): TerminalLine[] {
  return [
    { id: 1, type: "system", value: "Bem-vindo ao terminal do portfolio" },
    { id: 2, type: "system", value: "Para mais informacoes, digite help" },
  ];
}

export function PersistentTerminal({
  profile,
  projects,
  contact,
}: PersistentTerminalProps) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>(createInitialLines());
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const contactInfo = useMemo(() => {
    return {
      email: contact.find((item) => item.label === "Email")?.value ?? profile.email,
      linkedin:
        contact.find((item) => item.label === "LinkedIn")?.value ??
        "linkedin.com/in/lucasortizcampos",
      github:
        contact.find((item) => item.label === "GitHub")?.value ??
        "github.com/olucasortiz",
    };
  }, [contact, profile.email]);

  useEffect(() => {
    if (!scrollRef.current) {
      return;
    }

    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  function appendLines(nextLines: Omit<TerminalLine, "id">[]) {
    setLines((current) => [
      ...current,
      ...nextLines.map((line, index) => ({
        ...line,
        id: Date.now() + index + Math.random(),
      })),
    ]);
  }

  function downloadCv() {
    const link = document.createElement("a");
    link.href = "/cv-lucas-ortiz.pdf";
    link.download = "cv-lucas-ortiz.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleCommand(rawCommand: string) {
    const command = rawCommand.trim();
    const normalized = command.toLowerCase();

    appendLines([{ type: "command", value: command }]);

    if (normalized === "clear") {
      setLines(createInitialLines());
      return;
    }

    if (normalized === "help") {
      appendLines([
        { type: "output", value: "help" },
        { type: "output", value: "whoami" },
        { type: "output", value: "stack" },
        { type: "output", value: "cat stack.txt" },
        { type: "output", value: "projects" },
        { type: "output", value: "ls projects" },
        { type: "output", value: "status" },
        { type: "output", value: "contact" },
        { type: "output", value: "clear" },
        { type: "output", value: "date" },
        { type: "output", value: "echo <texto>" },
        { type: "output", value: "cv -> baixar curriculo" },
        { type: "output", value: "download cv -> baixar curriculo" },
      ]);
      return;
    }

    if (normalized === "whoami") {
      appendLines([
        {
          type: "output",
          value: `${profile.name} - Desenvolvedor Full Stack Junior`,
        },
      ]);
      return;
    }

    if (normalized === "stack" || normalized === "cat stack.txt") {
      appendLines([
        { type: "output", value: "Node.js" },
        { type: "output", value: "TypeScript" },
        { type: "output", value: "React" },
        { type: "output", value: "PostgreSQL" },
        { type: "output", value: "Docker" },
      ]);
      return;
    }

    if (normalized === "projects" || normalized === "ls projects") {
      appendLines(
        projects.map((project) => ({
          type: "output" as const,
          value: project.name,
        })),
      );
      return;
    }

    if (normalized === "status") {
      appendLines([
        { type: "output", value: "Disponivel para oportunidades Full Stack Junior" },
      ]);
      return;
    }

    if (normalized === "contact") {
      appendLines([
        { type: "output", value: `Email: ${contactInfo.email}` },
        { type: "output", value: `LinkedIn: ${contactInfo.linkedin}` },
        { type: "output", value: `GitHub: ${contactInfo.github}` },
      ]);
      return;
    }

    if (normalized === "date") {
      appendLines([
        { type: "output", value: new Date().toLocaleString("pt-BR") },
      ]);
      return;
    }

    if (normalized === "cv" || normalized === "download cv") {
      downloadCv();
      appendLines([
        { type: "output", value: "Baixando curriculo..." },
        { type: "output", value: "Download iniciado: cv-lucas-ortiz.pdf" },
        {
          type: "link",
          value: "Se o download nao iniciar automaticamente, clique aqui",
          href: "/cv-lucas-ortiz.pdf",
        },
      ]);
      return;
    }

    if (normalized.startsWith("echo ")) {
      appendLines([{ type: "output", value: command.slice(5) }]);
      return;
    }

    appendLines([
      { type: "error", value: "Comando nao reconhecido. Digite 'help'" },
    ]);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const command = input.trim();
    if (!command) {
      return;
    }

    handleCommand(command);
    setInput("");
  }

  return (
    <aside
      className="persistent-terminal flex h-[420px] min-h-[420px] max-h-[420px] flex-col overflow-hidden rounded-[28px] sm:h-[500px] sm:min-h-[500px] sm:max-h-[500px] xl:h-[min(64vh,620px)] xl:min-h-[min(64vh,620px)] xl:max-h-[min(64vh,620px)]"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-3 border-b border-slate-700/80 bg-[#111827] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-400">
            Terminal
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Painel tecnico persistente
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="terminal-scrollbar min-h-0 flex-1 overflow-y-auto bg-[#0b1220] px-5 py-5 font-mono text-sm leading-7"
      >
        {lines.map((line) => (
          <div key={line.id}>
            {line.type === "command" ? (
              <p className="text-emerald-300">lucas@portfolio:~$ {line.value}</p>
            ) : line.type === "error" ? (
              <p className="text-rose-300">{line.value}</p>
            ) : line.type === "link" ? (
              <a
                href={line.href}
                download="cv-lucas-ortiz.pdf"
                className="text-sky-300 underline underline-offset-4"
              >
                {line.value}
              </a>
            ) : line.type === "system" ? (
              <p className="text-slate-400">{line.value}</p>
            ) : (
              <p className="text-slate-300">{line.value}</p>
            )}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="mt-2">
          <label className="flex items-center gap-2 text-emerald-300">
            <span>lucas@portfolio:~$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-slate-100 outline-none placeholder:text-slate-500"
              placeholder="digite um comando"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
          </label>
        </form>
      </div>
    </aside>
  );
}
