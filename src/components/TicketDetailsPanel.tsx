import type { Ticket } from "../types/ticket";
import { CompanyHoverCard } from "./CompanyHoverCard";
import { useEffect, useState } from "react";
import type { CompanyProfile } from "../types/company";
import { getCompany } from "../services/ticketApi";

interface TicketDetailsPanelProps {
  ticket: Ticket;
}

function StatusBadge({ value }: { value: string }) {
  const color =
    value === "New"
      ? "bg-blue-50 text-blue-700 ring-blue-200"
      : value === "In Progress"
        ? "bg-amber-50 text-amber-700 ring-amber-200"
        : value === "Resolved"
          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
          : "bg-slate-50 text-slate-700 ring-slate-200";

  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${color}`}>{value}</span>;
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
      <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-slate-900">{value}</dd>
    </div>
  );
}

export function TicketDetailsPanel({ ticket }: TicketDetailsPanelProps) {
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile | null>(null);

  useEffect(() => {
    let isActive = true;
    setCompanyProfile(null);

    getCompany(ticket.company)
      .then(company => {
        if (isActive) setCompanyProfile(company);
      })
      .catch(() => {
        if (isActive) setCompanyProfile(null);
      });

    return () => {
      isActive = false;
    };
  }, [ticket.company]);

  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <h2 className="text-base font-semibold text-slate-950">Ticket Details</h2>
        <StatusBadge value={ticket.status} />
      </div>
      <dl className="grid gap-3 p-4 sm:grid-cols-2">
        <div className="group relative rounded-md border border-slate-200 bg-slate-50 p-3 outline-none ring-sky-200 focus-within:ring-2">
          <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">Company</dt>
          <dd className="mt-1">
            <button
              type="button"
              className="text-left text-sm font-medium text-sky-800 underline decoration-sky-300 underline-offset-2 hover:text-sky-950"
              aria-label={`View company details for ${ticket.company}`}
            >
              {ticket.company}
            </button>
          </dd>
          {companyProfile && <CompanyHoverCard company={companyProfile} />}
        </div>
        <DetailField label="Contact" value={ticket.contact} />
        <DetailField label="Priority" value={ticket.priority} />
        <DetailField label="Board / Queue" value={ticket.board} />
        <DetailField label="Type" value={ticket.type} />
        <DetailField label="Subtype" value={ticket.subtype} />
        <DetailField label="Item" value={ticket.item} />
        <DetailField label="Ticket ID" value={ticket.id} />
      </dl>
    </section>
  );
}
