import "dotenv/config";
import { env } from "@/lib/env";
import { processPendingNotifications } from "@/modules/notifications/notification.service";
import { buildApp } from "@/app";

const start = async () => {
  const app = await buildApp();

  setInterval(() => {
    void processPendingNotifications();
  }, 20_000);

  try {
    await app.listen({ port: env.port, host: "0.0.0.0" });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

void start();
