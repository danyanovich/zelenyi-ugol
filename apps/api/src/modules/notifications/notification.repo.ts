import { query } from "@/db/client";
import type { NotificationJobRecord } from "@/db/types";

type NotificationJobRow = {
  id: string;
  type: "telegram.order_created";
  order_id: string;
  status: "pending" | "sent" | "failed";
  attempt_count: number;
  last_error: string | null;
  next_attempt_at: string;
  created_at: string;
  updated_at: string;
};

const toNotificationJob = (row: NotificationJobRow): NotificationJobRecord => ({
  id: row.id,
  type: row.type,
  orderId: row.order_id,
  status: row.status,
  attemptCount: row.attempt_count,
  lastError: row.last_error,
  nextAttemptAt: row.next_attempt_at,
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

export const getPendingNotificationJobs = async () => {
  const result = await query<NotificationJobRow>(
    `
    SELECT * FROM notification_jobs
    WHERE status = 'pending' AND next_attempt_at <= now()
    ORDER BY created_at ASC
    LIMIT 20
    `
  );

  return result.rows.map(toNotificationJob);
};

export const updateNotificationJob = async (job: NotificationJobRecord) => {
  await query(
    `
    UPDATE notification_jobs
    SET status = $2,
        attempt_count = $3,
        last_error = $4,
        next_attempt_at = $5::timestamptz,
        updated_at = $6::timestamptz
    WHERE id = $1
    `,
    [job.id, job.status, job.attemptCount, job.lastError, job.nextAttemptAt, job.updatedAt]
  );
};
