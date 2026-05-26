import { Plus, Search } from "lucide-react";
import type { Ticket } from "../types/ticket";

interface ServiceBoardProps {
  tickets: Ticket[];
  onOpenTicket: (ticketId: string) => void;
  onCreateTicket: () => void;
}

function priorityClass(priority: Ticket["priority"]) {
  if (priority === "Critical") return "bg-rose-50 text-rose-700 ring-rose-200";
  if (priority === "High") return "bg-orange-50 text-orange-700 ring-orange-200";
  if (priority === "Medium") return "bg-amber-50 text-amber-700 ring-amber-200";
  return "bg-slate-50 text-slate-700 ring-slate-200";
}

function statusClass(status: Ticket["status"]) {
  if (status === "New") return "bg-blue-50 text-blue-700 ring-blue-200";
  if (status === "In Progress") return "bg-sky-50 text-sky-700 ring-sky-200";
  if (status === "Resolved") return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  return "bg-slate-50 text-slate-700 ring-slate-200";
}

export function ServiceBoard({ tickets, onOpenTicket, onCreateTicket }: ServiceBoardProps) {
  return (
    <main className="min-w-0">
      <header className="border-b border-slate-200 bg-white px-5 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Automatey Manage</p>
            <h1 className="mt-1 text-2xl font-semibold text-slate-950">Service Board</h1>
            <p className="mt-1 text-sm text-slate-600">Review, triage, and open support tickets.</p>
          </div>
          <button
            type="button"
            onClick={onCreateTicket}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-sky-700 px-4 text-sm font-semibold text-white hover:bg-sky-800"
          >
            <Plus className="h-4 w-4" />
            New Ticket
          </button>
        </div>
      </header>

      <section className="p-4">
        <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-950">All Tickets</h2>
              <p className="mt-1 text-sm text-slate-500">{tickets.length} tickets on the board</p>
            </div>
            <div className="flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-500">
              <Search className="h-4 w-4" />
              Search placeholder
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
                <tr>
                  <th className="px-4 py-3">Ticket</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Board</th>
                  <th className="px-4 py-3">Type / Item</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {tickets.map(ticket => (
                  <tr
                    key={ticket.id}
                    onClick={() => onOpenTicket(ticket.id)}
                    className="cursor-pointer hover:bg-sky-50"
                  >
                    <td className="px-4 py-4">
                      <div className="font-semibold text-sky-800">{ticket.id}</div>
                      <div className="mt-1 max-w-md text-slate-800">{ticket.summary}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-medium text-slate-900">{ticket.company}</div>
                      <div className="mt-1 text-xs text-slate-500">{ticket.contact}</div>
                    </td>
                    <td className="px-4 py-4 text-slate-700">{ticket.board}</td>
                    <td className="px-4 py-4">
                      <div className="text-slate-800">{ticket.type}</div>
                      <div className="mt-1 text-xs text-slate-500">{ticket.subtype} · {ticket.item}</div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${priorityClass(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClass(ticket.status)}`}>
                        {ticket.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
