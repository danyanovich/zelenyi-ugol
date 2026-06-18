import type { CartItem, Slot, SlotsResponse } from "@ovoshi/shared";
import { addMinutes, baseLeadTimeMinutes, formatSlotLabel, slotCapacity, slotSizeMinutes, startOfSlot } from "@/lib/time";
import { getMenuFromDb } from "@/modules/menu/menu.repo";
import { countOrdersForSlot } from "@/modules/orders/order.repo";

const loadForCart = async (items: CartItem[]) => {
  const menu = await getMenuFromDb();

  return items.reduce((sum, item) => {
    const menuItem = menu.items.find((entry) => entry.id === item.menuItemId);
    return sum + (menuItem?.prepTimeMinutes ?? 0) * item.qty;
  }, 0);
};

export const getSlots = async (items: CartItem[]): Promise<SlotsResponse> => {
  const now = new Date();
  const loadMinutes = Math.max(0, Math.ceil((await loadForCart(items)) / 3));
  const asapDate = addMinutes(now, baseLeadTimeMinutes + loadMinutes);
  const firstSlot = startOfSlot(asapDate);

  const slotsDraft = await Promise.all(
    Array.from({ length: 6 }, async (_, index) => {
    const slotTime = addMinutes(firstSlot, index * slotSizeMinutes);
    const readyAt = slotTime.toISOString();
      const currentLoad = await countOrdersForSlot(readyAt);
    const capacityLeft = Math.max(0, slotCapacity - currentLoad);

    return {
      id: readyAt,
      label: formatSlotLabel(slotTime),
      readyAt,
      isAvailable: capacityLeft > 0,
      capacityLeft
    };
    })
  );

  const slots: Slot[] = slotsDraft.filter((slot) => slot.isAvailable);

  return {
    generatedAt: now.toISOString(),
    asap: {
      readyAt: firstSlot.toISOString(),
      etaMinutes: Math.round((firstSlot.getTime() - now.getTime()) / 60_000)
    },
    slots
  };
};
