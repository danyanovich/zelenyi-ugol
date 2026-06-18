import { query } from "@/db/client";
import type { NotificationJobRecord } from "@/db/types";
import { sendTelegramMessage } from "@/modules/notifications/telegram.client";
import { getPendingNotificationJobs, updateNotificationJob } from "@/modules/notifications/notification.repo";

const makeId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

export const enqueueOrderCreatedNotification = (orderId: string) => {
  const now = new Date().toISOString();
  const job: NotificationJobRecord = {
    id: makeId("job"),
    type: "telegram.order_created",
    orderId,
    status: "pending",
    attemptCount: 0,
    lastError: null,
    nextAttemptAt: now,
    createdAt: now,
    updatedAt: now
  };
  return job;
};

export const processPendingNotifications = async () => {
  const pendingJobs = await getPendingNotificationJobs();

  for (const job of pendingJobs) {
    const result = await query<{
      order_number: string;
      total_amount: number;
      estimated_ready_at: string;
    }>(
      `
      SELECT order_number, total_amount, estimated_ready_at
      FROM orders
      WHERE id = $1
      LIMIT 1
      `,
      [job.orderId]
    );

    const order = result.rows[0];

    if (!order) {
      job.status = "failed";
      job.lastError = "Order not found";
      job.updatedAt = new Date().toISOString();
      await updateNotificationJob(job);
      continue;
    }

    try {
      await sendTelegramMessage(
        [
          `Новый заказ ${order.order_number}`,
          `Сумма: ${order.total_amount} ₽`,
          `Готовность: ${new Date(order.estimated_ready_at).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}`
        ].join("\n")
      );
      job.status = "sent";
      job.attemptCount += 1;
      job.updatedAt = new Date().toISOString();
      await updateNotificationJob(job);
    } catch (error) {
      job.attemptCount += 1;
      job.lastError = error instanceof Error ? error.message : "Unknown Telegram error";
      job.updatedAt = new Date().toISOString();
      job.nextAttemptAt = new Date(Date.now() + 60_000 * Math.min(15, job.attemptCount * 5)).toISOString();
      await updateNotificationJob(job);
    }
  }
};
