import { processPendingNotifications } from "@/modules/notifications/notification.service";

export const runWorkerTick = async () => {
  await processPendingNotifications();
};
