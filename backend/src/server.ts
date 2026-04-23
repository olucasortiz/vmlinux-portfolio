import Fastify from "fastify";
import cors from "@fastify/cors";
import { portfolioRoutes } from "./routes/portfolio-routes";

const app = Fastify({
  logger: true,
});

async function start() {
  await app.register(cors, {
    origin: [
    "http://localhost:3000",
    "https://vmlinux-portfolio.vercel.app/",
    ],
  });

  await app.register(portfolioRoutes);

  const port = Number(process.env.PORT ?? 3333);

  try {
    await app.listen({
      port,
      host: "0.0.0.0",
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

start();
