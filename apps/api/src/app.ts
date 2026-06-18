import cors from "@fastify/cors";
import Fastify from "fastify";
import { initDb } from "@/db/init";
import { registerAdminRoutes } from "@/routes/admin";
import { registerJobRoutes } from "@/routes/jobs";
import { registerMenuRoutes } from "@/routes/menu";
import { registerOrderRoutes } from "@/routes/order";
import { registerSlotsRoutes } from "@/routes/slots";

export const buildApp = async () => {
  const app = Fastify({ logger: true });

  await app.register(cors, { origin: true });
  await initDb();

  app.get("/health", async () => ({ ok: true }));

  registerMenuRoutes(app);
  registerSlotsRoutes(app);
  registerOrderRoutes(app);
  registerJobRoutes(app);
  registerAdminRoutes(app);

  return app;
};
