import { Building2, MapPin } from "lucide-react";
import type { CompanyProfile } from "../types/company";

interface CompanyHoverCardProps {
  company: CompanyProfile;
}

export function CompanyHoverCard({ company }: CompanyHoverCardProps) {
  const fields = [
    ["Site Name", company.siteName],
    ["Address Line 1", company.addressLine1],
    ["Address Line 2", company.addressLine2],
    ["City", company.city],
    ["State", company.state],
    ["Zip", company.zip],
    ["Country", company.country]
  ];

  return (
    <div className="pointer-events-none absolute left-0 top-full z-30 mt-2 hidden w-80 rounded-lg border border-slate-200 bg-white p-4 text-left shadow-panel group-hover:block group-focus-within:block">
      <div className="flex items-start gap-3 border-b border-slate-100 pb-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-sky-50 text-sky-700">
          <Building2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">{company.name}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            Company sample profile
          </p>
        </div>
      </div>
      <dl className="mt-3 grid gap-2 text-sm">
        {fields.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[105px_minmax(0,1fr)] gap-3">
            <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">{label}</dt>
            <dd className="text-slate-800">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
