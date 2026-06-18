import type { FastifyInstance } from "fastify";
import { processPendingNotifications } from "@/modules/notifications/notification.service";

export const registerJobRoutes = (app: FastifyInstance) => {
  app.post("/api/jobs/process-telegram", async () => {
    await processPendingNotifications();
    return { ok: true };
  });
};
