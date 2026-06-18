import type { CartItem } from "@ovoshi/shared";
import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { getSlots } from "@/modules/slots/slot.service";

const slotsQuerySchema = z.object({
  items: z.string().optional()
});

const parseItems = (encodedItems?: string): CartItem[] => {
  if (!encodedItems) {
    return [];
  }

  return encodedItems.split(",").map((entry) => {
    const [menuItemId, qtyRaw] = entry.split(":");
    return {
      menuItemId,
      qty: Number(qtyRaw ?? 1),
      selectedOptions: []
    };
  });
};

export const registerSlotsRoutes = (app: FastifyInstance) => {
  app.get("/api/slots", async (request, reply) => {
    const query = slotsQuerySchema.safeParse(request.query);

    if (!query.success) {
      return reply.status(400).send({ message: "Некорректный query для слотов." });
    }

    return await getSlots(parseItems(query.data.items));
  });
};
