import type { CartItem, MenuItem, MenuOption, OrderRequest, OrderResponse } from "@ovoshi/shared";
import type { OrderRecord } from "@/db/types";
import { normalizePhone } from "@/lib/phone";
import { upsertCustomer } from "@/modules/customers/customer.service";
import { enqueueOrderCreatedNotification } from "@/modules/notifications/notification.service";
import { getMenuFromDb } from "@/modules/menu/menu.repo";
import { createOrderInDb, findOrderByIdempotencyKey } from "@/modules/orders/order.repo";
import { getSlots } from "@/modules/slots/slot.service";

const makeId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

const computeLineTotal = (
  items: CartItem[],
  menuById: Map<string, MenuItem>,
  optionsById: Map<string, MenuOption>
) =>
  items.reduce((sum, item) => {
    const menuItem = menuById.get(item.menuItemId);

    if (!menuItem || !menuItem.isAvailable) {
      throw new Error("Одна из позиций сейчас недоступна.");
    }

    const optionsTotal = item.selectedOptions
      .map((optionId) => optionsById.get(optionId))
      .filter((option): option is MenuOption => Boolean(option))
      .reduce((optionsSum, option) => optionsSum + option.priceDelta, 0);

    return sum + (menuItem.price + optionsTotal) * item.qty;
  }, 0);

export const createOrder = async (payload: OrderRequest): Promise<OrderResponse> => {
  const duplicate = await findOrderByIdempotencyKey(payload.idempotencyKey);

  if (duplicate) {
    return {
      orderId: duplicate.id,
      orderNumber: duplicate.orderNumber,
      status: "accepted",
      total: duplicate.totalAmount,
      currency: "RUB",
      pickup: {
        readyAt: duplicate.estimatedReadyAt,
        slotLabel: new Date(duplicate.pickupSlotAt).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })
      }
    };
  }

  const menu = await getMenuFromDb();
  const menuById = new Map(menu.items.map((item) => [item.id, item]));
  const optionsById = new Map(menu.items.flatMap((item) => item.options.map((option) => [option.id, option] as const)));
  const phone = normalizePhone(payload.customer.phone);
  const customer = await upsertCustomer(phone, payload.customer.name.trim());
  const slots = await getSlots(payload.items);
  const slot = slots.slots.find((entry) => entry.id === payload.pickup.slotId);

  if (!slot) {
    throw new Error("Выбранный слот уже занят. Обновите время готовности.");
  }

  const total = computeLineTotal(payload.items, menuById, optionsById);
  const now = new Date().toISOString();
  const order: OrderRecord = {
    id: makeId("ord"),
    orderNumber: "",
    customerId: customer.id,
    status: "accepted",
    source: "web",
    totalAmount: total,
    currency: "RUB",
    pickupType: payload.pickup.type,
    pickupSlotAt: slot.readyAt,
    estimatedReadyAt: slot.readyAt,
    idempotencyKey: payload.idempotencyKey,
    createdAt: now,
    updatedAt: now,
    items: payload.items
  };

  const job = enqueueOrderCreatedNotification(order.id);
  const orderNumber = await createOrderInDb({
    order,
    customerUpdatedAt: now,
    items: payload.items,
    menuById,
    optionsById,
    job
  });

  order.orderNumber = orderNumber;

  return {
    orderId: order.id,
    orderNumber,
    status: "accepted",
    total,
    currency: "RUB",
    pickup: {
      readyAt: slot.readyAt,
      slotLabel: slot.label
    }
  };
};
