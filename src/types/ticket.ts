export type TicketPriority = "Low" | "Medium" | "High" | "Critical";

export type TicketStatus = "New" | "In Progress" | "Waiting on Client" | "Resolved";

export interface TicketAttachment {
  id: string;
  fileName: string;
  size: string;
}

export interface TicketActivity {
  id: string;
  actor: string;
  timestamp: string;
  message: string;
}

export interface Ticket {
  id: string;
  summary: string;
  company: string;
  contact: string;
  priority: TicketPriority;
  status: TicketStatus;
  board: string;
  type: string;
  subtype: string;
  item: string;
  initialDescription: string;
  internalNotes: string[];
  attachments: TicketAttachment[];
  activity: TicketActivity[];
}

export interface TicketAnalysis {
  category: string;
  intent: string;
  summary: string;
  possibleSolution: string;
  troubleshootingSteps: string[];
  questionsToAsk: string[];
  suggestedTicketNote: string;
  escalationPath: string;
  confidence: number;
}
