import type { AdminOrder, CartItem, MenuItem, MenuOption, OrderStatus } from "@ovoshi/shared";
import type { PoolClient } from "pg";
import { query, withTransaction } from "@/db/client";
import type { NotificationJobRecord, OrderRecord } from "@/db/types";

type OrderRow = {
  id: string;
  order_number: string;
  customer_id: string;
  status: OrderStatus;
  source: "web";
  total_amount: number;
  currency: "RUB";
  pickup_type: "asap" | "timeslot";
  pickup_slot_at: string;
  estimated_ready_at: string;
  idempotency_key: string;
  created_at: string;
  updated_at: string;
};

type OrderItemRow = {
  id: string;
  order_id: string;
  menu_item_id: string;
  qty: number;
};

type OrderItemOptionRow = {
  order_item_id: string;
  menu_option_id: string;
};

const toOrderRecord = (
  order: OrderRow,
  orderItems: OrderItemRow[],
  orderItemOptions: OrderItemOptionRow[]
): OrderRecord => ({
  id: order.id,
  orderNumber: order.order_number,
  customerId: order.customer_id,
  status: order.status,
  source: order.source,
  totalAmount: order.total_amount,
  currency: order.currency,
  pickupType: order.pickup_type,
  pickupSlotAt: order.pickup_slot_at,
  estimatedReadyAt: order.estimated_ready_at,
  idempotencyKey: order.idempotency_key,
  createdAt: order.created_at,
  updatedAt: order.updated_at,
  items: orderItems
    .filter((item) => item.order_id === order.id)
    .map((item) => ({
      menuItemId: item.menu_item_id,
      qty: item.qty,
      selectedOptions: orderItemOptions
        .filter((option) => option.order_item_id === item.id)
        .map((option) => option.menu_option_id)
    }))
});

export const findOrderByIdempotencyKey = async (idempotencyKey: string): Promise<OrderRecord | null> => {
  const orderResult = await query<OrderRow>("SELECT * FROM orders WHERE idempotency_key = $1 LIMIT 1", [idempotencyKey]);
  const order = orderResult.rows[0];

  if (!order) {
    return null;
  }

  const [{ rows: orderItems }, { rows: orderItemOptions }] = await Promise.all([
    query<OrderItemRow>("SELECT id, order_id, menu_item_id, qty FROM order_items WHERE order_id = $1", [order.id]),
    query<OrderItemOptionRow>(
      `
      SELECT oio.order_item_id, oio.menu_option_id
      FROM order_item_options oio
      JOIN order_items oi ON oi.id = oio.order_item_id
      WHERE oi.order_id = $1
      `,
      [order.id]
    )
  ]);

  return toOrderRecord(order, orderItems, orderItemOptions);
};

export const countOrdersForSlot = async (slotIso: string) => {
  const result = await query<{ qty_sum: string | null }>(
    `
    SELECT COALESCE(SUM(oi.qty), 0) AS qty_sum
    FROM orders o
    JOIN order_items oi ON oi.order_id = o.id
    WHERE o.pickup_slot_at = $1::timestamptz
      AND o.status = 'accepted'
    `,
    [slotIso]
  );

  return Number(result.rows[0]?.qty_sum ?? 0);
};

export const getNextOrderNumber = async (client: PoolClient) => {
  const result = await client.query<{ next_number: number }>(
    `
    SELECT COALESCE(MAX(CAST(SUBSTRING(order_number FROM 3) AS integer)), 180) + 1 AS next_number
    FROM orders
    WHERE order_number ~ '^A-[0-9]+$'
    `
  );

  return `A-${result.rows[0].next_number}`;
};

export const createOrderInDb = async (params: {
  order: OrderRecord;
  customerUpdatedAt: string;
  items: CartItem[];
  menuById: Map<string, MenuItem>;
  optionsById: Map<string, MenuOption>;
  job: NotificationJobRecord;
}) => {
  return await withTransaction(async (client) => {
    const orderNumber = await getNextOrderNumber(client);

    await client.query(
      `
      UPDATE customers
      SET last_order_at = $2::timestamptz, updated_at = $2::timestamptz
      WHERE id = $1
      `,
      [params.order.customerId, params.customerUpdatedAt]
    );

    await client.query(
      `
      INSERT INTO orders (
        id, order_number, customer_id, status, source, total_amount, currency, pickup_type,
        pickup_slot_at, estimated_ready_at, idempotency_key, created_at, updated_at
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::timestamptz,$10::timestamptz,$11,$12::timestamptz,$13::timestamptz)
      `,
      [
        params.order.id,
        orderNumber,
        params.order.customerId,
        params.order.status,
        params.order.source,
        params.order.totalAmount,
        params.order.currency,
        params.order.pickupType,
        params.order.pickupSlotAt,
        params.order.estimatedReadyAt,
        params.order.idempotencyKey,
        params.order.createdAt,
        params.order.updatedAt
      ]
    );

    for (const item of params.items) {
      const menuItem = params.menuById.get(item.menuItemId);

      if (!menuItem) {
        throw new Error("Menu item not found while saving order.");
      }

      const selectedOptions = item.selectedOptions
        .map((optionId) => params.optionsById.get(optionId))
        .filter((option): option is MenuOption => Boolean(option));

      const unitPrice = menuItem.price + selectedOptions.reduce((sum, option) => sum + option.priceDelta, 0);
      const orderItemId = `oit_${Math.random().toString(36).slice(2, 10)}`;

      await client.query(
        `
        INSERT INTO order_items (
          id, order_id, menu_item_id, name_snapshot, price_snapshot, qty, line_total
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7)
        `,
        [orderItemId, params.order.id, menuItem.id, menuItem.name, unitPrice, item.qty, unitPrice * item.qty]
      );

      for (const option of selectedOptions) {
        await client.query(
          `
          INSERT INTO order_item_options (
            id, order_item_id, menu_option_id, name_snapshot, price_delta_snapshot
          )
          VALUES ($1,$2,$3,$4,$5)
          `,
          [`oio_${Math.random().toString(36).slice(2, 10)}`, orderItemId, option.id, option.name, option.priceDelta]
        );
      }
    }

    await client.query(
      `
      INSERT INTO notification_jobs (
        id, type, order_id, status, attempt_count, last_error, next_attempt_at, created_at, updated_at
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7::timestamptz,$8::timestamptz,$9::timestamptz)
      `,
      [
        params.job.id,
        params.job.type,
        params.job.orderId,
        params.job.status,
        params.job.attemptCount,
        params.job.lastError,
        params.job.nextAttemptAt,
        params.job.createdAt,
        params.job.updatedAt
      ]
    );

    return orderNumber;
  });
};

type AdminOrderRow = {
  id: string;
  order_number: string;
  status: OrderStatus;
  customer_name: string;
  customer_phone: string;
  total_amount: number;
  currency: "RUB";
  pickup_slot_at: string;
  created_at: string;
};

type AdminOrderItemRow = {
  order_id: string;
  menu_item_id: string;
  name_snapshot: string;
  qty: number;
};

type AdminOrderOptionRow = {
  order_id: string;
  menu_item_id: string;
  menu_option_id: string;
  name_snapshot: string;
};

export const listAdminOrders = async (status?: OrderStatus): Promise<AdminOrder[]> => {
  const values: unknown[] = [];
  const whereClause = status ? "WHERE o.status = $1" : "";

  if (status) {
    values.push(status);
  }

  const ordersResult = await query<AdminOrderRow>(
    `
    SELECT
      o.id,
      o.order_number,
      o.status,
      c.name AS customer_name,
      c.phone_e164 AS customer_phone,
      o.total_amount,
      o.currency,
      o.pickup_slot_at,
      o.created_at
    FROM orders o
    JOIN customers c ON c.id = o.customer_id
    ${whereClause}
    ORDER BY o.created_at DESC
    LIMIT 100
    `,
    values
  );

  const orderIds = ordersResult.rows.map((row) => row.id);

  if (orderIds.length === 0) {
    return [];
  }

  const [itemsResult, optionsResult] = await Promise.all([
    query<AdminOrderItemRow>(
      `
      SELECT oi.order_id, oi.menu_item_id, oi.name_snapshot, oi.qty
      FROM order_items oi
      WHERE oi.order_id = ANY($1::text[])
      ORDER BY oi.order_id
      `,
      [orderIds]
    ),
    query<AdminOrderOptionRow>(
      `
      SELECT oi.order_id, oi.menu_item_id, oio.menu_option_id, oio.name_snapshot
      FROM order_item_options oio
      JOIN order_items oi ON oi.id = oio.order_item_id
      WHERE oi.order_id = ANY($1::text[])
      ORDER BY oi.order_id
      `,
      [orderIds]
    )
  ]);

  return ordersResult.rows.map((orderRow) => ({
    id: orderRow.id,
    orderNumber: orderRow.order_number,
    status: orderRow.status,
    customerName: orderRow.customer_name,
    customerPhone: orderRow.customer_phone,
    totalAmount: orderRow.total_amount,
    currency: orderRow.currency,
    pickupSlotAt: orderRow.pickup_slot_at,
    createdAt: orderRow.created_at,
    items: itemsResult.rows
      .filter((item) => item.order_id === orderRow.id)
      .map((item) => ({
        menuItemId: item.menu_item_id,
        name: item.name_snapshot,
        qty: item.qty,
        selectedOptions: optionsResult.rows
          .filter((option) => option.order_id === orderRow.id && option.menu_item_id === item.menu_item_id)
          .map((option) => option.name_snapshot)
      }))
  }));
};

export const updateOrderStatusInDb = async (orderId: string, status: OrderStatus) => {
  const result = await query<{ id: string }>(
    `
    UPDATE orders
    SET status = $2, updated_at = now()
    WHERE id = $1
    RETURNING id
    `,
    [orderId, status]
  );

  return result.rows[0] ?? null;
};
