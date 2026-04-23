"use client";

import { fallbackPortfolioData } from "@/services/fallback-data";
import type { DataSource, PortfolioData } from "@/types/portfolio";
//configracao
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed for ${path}`);
  }

  return response.json() as Promise<T>;
}

export async function loadPortfolioData(): Promise<{
  data: PortfolioData;
  source: DataSource;
}> {
  try {
    const [profile, projects, skills, contact, certificates, journey] =
      await Promise.all([
        fetchJson<PortfolioData["profile"]>("/api/profile"),
        fetchJson<PortfolioData["projects"]>("/api/projects"),
        fetchJson<PortfolioData["skills"]>("/api/skills"),
        fetchJson<PortfolioData["contact"]>("/api/contact"),
        fetchJson<PortfolioData["certificates"]>("/api/certificates"),
        fetchJson<PortfolioData["journey"]>("/api/journey"),
      ]);

    return {
      data: { profile, projects, skills, contact, certificates, journey },
      source: "api",
    };
  } catch {
    return {
      data: fallbackPortfolioData,
      source: "fallback",
    };
  }
}
