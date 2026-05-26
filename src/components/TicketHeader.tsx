import type { Ticket } from "../types/ticket";

interface TicketHeaderProps {
  tickets: Ticket[];
  selectedTicketId: string;
  onSelectTicket: (ticketId: string) => void;
  onCreateTicket: () => void;
  onBackToBoard: () => void;
}

export function TicketHeader({ tickets, selectedTicketId, onSelectTicket, onCreateTicket, onBackToBoard }: TicketHeaderProps) {
  const selectedTicket = tickets.find(ticket => ticket.id === selectedTicketId);

  return (
    <header className="border-b border-slate-200 bg-white px-5 py-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Service Ticket</p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-950">
            {selectedTicket?.id}: {selectedTicket?.summary}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {selectedTicket?.company} · {selectedTicket?.contact} · {selectedTicket?.board}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={onBackToBoard}
            className="h-10 rounded-md bg-white px-4 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
          >
            Back to Board
          </button>
          <select
            value={selectedTicketId}
            onChange={event => onSelectTicket(event.target.value)}
            className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-800"
            aria-label="Select ticket"
          >
            {tickets.map(ticket => (
              <option key={ticket.id} value={ticket.id}>
                {ticket.id} - {ticket.company}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onCreateTicket}
            className="h-10 rounded-md bg-white px-4 text-sm font-semibold text-sky-800 ring-1 ring-sky-200 hover:bg-sky-50"
          >
            New Ticket
          </button>
          <button className="h-10 rounded-md bg-sky-700 px-4 text-sm font-semibold text-white hover:bg-sky-800">
            Save Ticket
          </button>
        </div>
      </div>
    </header>
  );
}
