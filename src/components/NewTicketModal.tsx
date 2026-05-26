import { X } from "lucide-react";
import { useState } from "react";
import type { Ticket, TicketPriority } from "../types/ticket";
import { createTicket } from "../services/ticketApi";

interface NewTicketModalProps {
  onClose: () => void;
  onCreated: (ticket: Ticket) => void;
}

const priorities: TicketPriority[] = ["Low", "Medium", "High", "Critical"];

export function NewTicketModal({ onClose, onCreated }: NewTicketModalProps) {
  const [summary, setSummary] = useState("");
  const [company, setCompany] = useState("Cloud Hybrid Demo Client");
  const [contact, setContact] = useState("");
  const [board, setBoard] = useState("Triage");
  const [priority, setPriority] = useState<TicketPriority>("Medium");
  const [type, setType] = useState("Request");
  const [subtype, setSubtype] = useState("Microsoft 365");
  const [item, setItem] = useState("General");
  const [description, setDescription] = useState("");

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError(null);

    try {
      const ticket = await createTicket({
        summary: summary.trim(),
        company: company.trim(),
        contact: contact.trim(),
        priority,
        board: board.trim(),
        type: type.trim(),
        subtype: subtype.trim(),
        item: item.trim(),
        initialDescription: description.trim() || summary.trim()
      });
      onCreated(ticket);
    } catch {
      setError("Could not create ticket. Please check the required fields and try again.");
    } finally {
      setIsSaving(false);
    }
  }

  const canCreate = summary.trim().length > 0 && company.trim().length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="w-full max-w-2xl rounded-lg bg-white shadow-panel">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Service Board</p>
            <h2 className="text-lg font-semibold text-slate-950">Create New Ticket</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-white p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close new ticket form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 p-5">
          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Summary
            <input
              value={summary}
              onChange={event => setSummary(event.target.value)}
              className="h-10 rounded-md border border-slate-300 px-3 text-sm"
              placeholder="Briefly describe the issue or request"
              autoFocus
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Company
              <input value={company} onChange={event => setCompany(event.target.value)} className="h-10 rounded-md border border-slate-300 px-3 text-sm" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Contact
              <input value={contact} onChange={event => setContact(event.target.value)} className="h-10 rounded-md border border-slate-300 px-3 text-sm" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Board
              <input value={board} onChange={event => setBoard(event.target.value)} className="h-10 rounded-md border border-slate-300 px-3 text-sm" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Priority
              <select
                value={priority}
                onChange={event => setPriority(event.target.value as TicketPriority)}
                className="h-10 rounded-md border border-slate-300 px-3 text-sm"
              >
                {priorities.map(value => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Type
              <input value={type} onChange={event => setType(event.target.value)} className="h-10 rounded-md border border-slate-300 px-3 text-sm" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Subtype
              <input value={subtype} onChange={event => setSubtype(event.target.value)} className="h-10 rounded-md border border-slate-300 px-3 text-sm" />
            </label>
          </div>

          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Item
            <input value={item} onChange={event => setItem(event.target.value)} className="h-10 rounded-md border border-slate-300 px-3 text-sm" />
          </label>

          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Initial Description
            <textarea
              value={description}
              onChange={event => setDescription(event.target.value)}
              className="min-h-28 rounded-md border border-slate-300 px-3 py-2 text-sm"
              placeholder="Add the requester details, symptoms, and expected outcome"
            />
          </label>

          {error && <div className="rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}

          <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
            <button type="button" onClick={onClose} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canCreate || isSaving}
              className="rounded-md bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isSaving ? "Creating..." : "Create Ticket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
