import type { TicketActivity } from "../types/ticket";

interface ActivityLogProps {
  activity: TicketActivity[];
}

export function ActivityLog({ activity }: ActivityLogProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-950">Activity Timeline</h2>
      <div className="mt-4 grid gap-3">
        {activity.map(item => (
          <div key={item.id} className="border-l-2 border-sky-200 pl-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">{item.actor}</span>
              <span>{item.timestamp}</span>
            </div>
            <p className="mt-1 text-sm text-slate-700">{item.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
