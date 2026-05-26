import type { CompanyProfile } from "../types/company";
import type { Ticket, TicketAnalysis, TicketPriority } from "../types/ticket";
import { apiClient } from "./apiClient";

export interface CreateTicketInput {
  summary: string;
  company: string;
  contact: string;
  board: string;
  priority: TicketPriority;
  type: string;
  subtype: string;
  item: string;
  initialDescription: string;
}

export function getTickets() {
  return apiClient<Ticket[]>("/api/tickets");
}

export function getTicket(ticketId: string) {
  return apiClient<Ticket>(`/api/tickets/${encodeURIComponent(ticketId)}`);
}

export function createTicket(input: CreateTicketInput) {
  return apiClient<Ticket>("/api/tickets", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export function addTicketNote(ticketId: string, note: string) {
  return apiClient<Ticket>(`/api/tickets/${encodeURIComponent(ticketId)}/notes`, {
    method: "POST",
    body: JSON.stringify({ note })
  });
}

export function getCompany(companyName: string) {
  return apiClient<CompanyProfile>(`/api/companies/${encodeURIComponent(companyName)}`);
}

export function analyzeTicket(ticket: Ticket) {
  return apiClient<TicketAnalysis>("/api/analyze", {
    method: "POST",
    body: JSON.stringify({ ticket })
  });
}
