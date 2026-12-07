import type {
  Ticket,
  TicketCreationHistoryResponse,
  TicketsResponse,
  TicketStatisticsResponse,
  UpdateTicketInput,
} from "../types/ticket.types";
import api from "../../../lib/axios";
import type { ApiResponse } from "../../auth/types/auth.types";

export async function getTickets(
  page: number,
  limit: number,
): Promise<TicketsResponse> {
  const response = await api.get<TicketsResponse>("/api/tickets", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
}

export async function getTicketById(id: string): Promise<ApiResponse<Ticket>> {
  const response = await api.get<ApiResponse<Ticket>>(`/api/tickets/${id}`);

  return response.data;
}

export async function createTicket(
  title: string,
  description: string,
): Promise<ApiResponse<Ticket>> {
  const response = await api.post<ApiResponse<Ticket>>("/api/tickets", {
    title,
    description,
  });

  return response.data;
}

export async function getTicketStatistics(): Promise<TicketStatisticsResponse> {
  const response = await api.get<TicketStatisticsResponse>(
    "/api/tickets/statistics",
  );

  return response.data;
}

export async function getTicketCreationHistory(): Promise<TicketCreationHistoryResponse> {
  const response = await api.get<TicketCreationHistoryResponse>(
    "/api/tickets/creation-history",
  );

  return response.data;
}

export async function updateTicket(
  data: UpdateTicketInput,
  id: string,
): Promise<ApiResponse<Ticket>> {
  const response = await api.patch<ApiResponse<Ticket>>(
    `/api/tickets/${id}`,
    data,
  );

  return response.data;
}

export async function deleteTicket(id: string): Promise<ApiResponse<Ticket>> {
  const response = await api.delete<ApiResponse<Ticket>>(`/api/tickets/${id}`);

  return response.data;
}
