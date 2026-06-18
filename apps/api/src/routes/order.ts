import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { createOrder } from "@/modules/orders/order.service";

const orderSchema = z.object({
  idempotencyKey: z.string().min(8),
  customer: z.object({
    phone: z.string().min(10),
    name: z.string().min(2)
  }),
  items: z
    .array(
      z.object({
        menuItemId: z.string(),
        qty: z.number().int().positive(),
        selectedOptions: z.array(z.string())
      })
    )
    .min(1),
  pickup: z.object({
    type: z.enum(["asap", "timeslot"]),
    slotId: z.string().optional()
  }),
  agreements: z.object({
    policyAccepted: z.literal(true),
    offerAccepted: z.literal(true)
  }),
  source: z.literal("web")
});

export const registerOrderRoutes = (app: FastifyInstance) => {
  app.post("/api/order", async (request, reply) => {
    const parsed = orderSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply.status(400).send({
        message: "Проверьте форму: телефон, имя, состав заказа и согласия обязательны."
      });
    }

    try {
      return await createOrder(parsed.data);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Не удалось создать заказ.";
      return reply.status(409).send({ message });
    }
  });
};
