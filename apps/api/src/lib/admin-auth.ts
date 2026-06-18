import type { FastifyReply, FastifyRequest } from "fastify";
import { env } from "@/lib/env";

export const requireAdmin = (request: FastifyRequest, reply: FastifyReply) => {
  if (!env.adminToken) {
    return true;
  }

  const token = request.headers["x-admin-token"];

  if (token === env.adminToken) {
    return true;
  }

  reply.status(401).send({ message: "Admin token is required." });
  return false;
};
