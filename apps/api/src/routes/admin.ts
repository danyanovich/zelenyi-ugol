import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-auth";
import { listAdminOrders, updateOrderStatusInDb } from "@/modules/orders/order.repo";

const ordersQuerySchema = z.object({
  status: z.enum(["accepted", "preparing", "ready", "cancelled"]).optional()
});

const updateStatusSchema = z.object({
  status: z.enum(["accepted", "preparing", "ready", "cancelled"])
});

export const registerAdminRoutes = (app: FastifyInstance) => {
  app.get("/api/admin/orders", async (request, reply) => {
    if (!requireAdmin(request, reply)) {
      return;
    }

    const parsed = ordersQuerySchema.safeParse(request.query);

    if (!parsed.success) {
      return reply.status(400).send({ message: "Invalid status filter." });
    }

    return await listAdminOrders(parsed.data.status);
  });

  app.patch("/api/admin/orders/:id/status", async (request, reply) => {
    if (!requireAdmin(request, reply)) {
      return;
    }

    const params = z.object({ id: z.string().min(1) }).safeParse(request.params);
    const body = updateStatusSchema.safeParse(request.body);

    if (!params.success || !body.success) {
      return reply.status(400).send({ message: "Invalid order status payload." });
    }

    const updated = await updateOrderStatusInDb(params.data.id, body.data.status);

    if (!updated) {
      return reply.status(404).send({ message: "Order not found." });
    }

    return { ok: true };
  });
};
