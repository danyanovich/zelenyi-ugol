import { getMenu } from "@/modules/menu/menu.service";
import type { FastifyInstance } from "fastify";

export const registerMenuRoutes = (app: FastifyInstance) => {
  app.get("/api/menu", async () => await getMenu());
};
