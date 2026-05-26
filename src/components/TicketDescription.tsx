import { Paperclip } from "lucide-react";
import type { Ticket } from "../types/ticket";

interface TicketDescriptionProps {
  ticket: Ticket;
  notes: string[];
}

export function TicketDescription({ ticket, notes }: TicketDescriptionProps) {
  return (
    <div className="grid gap-4">
      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-base font-semibold text-slate-950">Initial Description</h2>
        <p className="mt-3 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700">
          {ticket.initialDescription}
        </p>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-base font-semibold text-slate-950">Internal Notes</h2>
        <div className="mt-3 grid gap-2">
          {notes.map((note, index) => (
            <div key={`${note}-${index}`} className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              {note}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-base font-semibold text-slate-950">Attachments</h2>
        <div className="mt-3 grid gap-2">
          {ticket.attachments.length ? (
            ticket.attachments.map(attachment => (
              <div key={attachment.id} className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm">
                <Paperclip className="h-4 w-4 text-slate-500" />
                <span className="font-medium text-slate-800">{attachment.fileName}</span>
                <span className="text-slate-500">{attachment.size}</span>
              </div>
            ))
          ) : (
            <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
              No attachments added to this ticket.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
