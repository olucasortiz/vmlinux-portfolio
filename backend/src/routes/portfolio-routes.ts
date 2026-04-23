import type { FastifyInstance } from "fastify";
import {
  certificates,
  contact,
  journey,
  profile,
  projects,
  skills,
} from "../data/portfolio-data";

export async function portfolioRoutes(app: FastifyInstance) {
  app.get("/health", async () => ({ status: "ok" }));

  app.get("/api/profile", async () => profile);
  app.get("/api/projects", async () => projects);
  app.get("/api/projects/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const project = projects.find((item) => item.id === id);

    if (!project) {
      reply.code(404);
      return { message: "Projeto nao encontrado." };
    }

    return project;
  });

  app.get("/api/skills", async () => skills);
  app.get("/api/contact", async () => contact);
  app.get("/api/certificates", async () => certificates);
  app.get("/api/journey", async () => journey);
}
