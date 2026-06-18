import type { CartItem } from "@ovoshi/shared";
import type { OrderStatus } from "@ovoshi/shared";

export type CustomerRecord = {
  id: string;
  phoneE164: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  lastOrderAt: string | null;
};

export type OrderRecord = {
  id: string;
  orderNumber: string;
  customerId: string;
  status: OrderStatus;
  source: "web";
  totalAmount: number;
  currency: "RUB";
  pickupType: "asap" | "timeslot";
  pickupSlotAt: string;
  estimatedReadyAt: string;
  idempotencyKey: string;
  createdAt: string;
  updatedAt: string;
  items: CartItem[];
};

export type NotificationJobRecord = {
  id: string;
  type: "telegram.order_created";
  orderId: string;
  status: "pending" | "sent" | "failed";
  attemptCount: number;
  lastError: string | null;
  nextAttemptAt: string;
  createdAt: string;
  updatedAt: string;
};
