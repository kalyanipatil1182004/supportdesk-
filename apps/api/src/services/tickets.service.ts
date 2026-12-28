import { ticketsRepository } from "../repositories/tickets.repository";
import type { z } from "zod";
import type { UserRole } from "@prisma/client";
import {
  createTicketSchema,
  ticketListQuerySchema,
  updateTicketSchema,
} from "../validators/tickets.schema";

type CreateTicketInput = z.infer<typeof createTicketSchema>;
type TicketListQuery = z.infer<typeof ticketListQuerySchema>;
type UpdateTicketInput = z.infer<typeof updateTicketSchema>;

export const ticketsService = {
  findAll(userId: number, role: UserRole, query: TicketListQuery) {
    const creatorId = role === "customer" ? userId : undefined;
    return ticketsRepository.findAll(creatorId, query);
  },

  async findById(id: number, userId: number, role: UserRole) {
    const creatorId = role === "customer" ? userId : undefined;

    const ticket = await ticketsRepository.findById(id, creatorId);

    if (!ticket) {
      throw Object.assign(new Error("Ticket not found"), {
        statusCode: 404,
      });
    }

    return ticket;
  },

  async create(data: CreateTicketInput, userId: number) {
  const ticket = await ticketsRepository.create({
    ...data,
    creatorId: userId,
  });

  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ticketId: ticket.id,
          title: ticket.title,
          priority: ticket.priority,
          status: ticket.status,
        }),
        signal: AbortSignal.timeout(5000),
      });

      if (!response.ok) {
        console.error(
          `[n8n] Webhook failed with status ${response.status}`
        );
      }
    } catch (error) {
      console.error("[n8n] Webhook request failed:", error);
    }
  }

  return ticket;
},

  async update(
    id: number,
    data: UpdateTicketInput,
    userId: number,
    role: UserRole
  ) {
    if (role === "customer" && data.status !== undefined) {
      throw Object.assign(new Error("Access forbidden"), {
        statusCode: 403,
      });
    }

    const creatorId = role === "customer" ? userId : undefined;

    const ticket = await ticketsRepository.update(
      id,
      data,
      creatorId
    );

    if (!ticket) {
      throw Object.assign(new Error("Ticket not found"), {
        statusCode: 404,
      });
    }

    return ticket;
  },
};