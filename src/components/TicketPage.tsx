import { NavLink, Outlet } from "react-router-dom";

const navItems = ["Service Board", "Companies", "Contacts", "Configurations", "Time", "Reports"];

export function TicketPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="grid min-h-screen lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav className="hidden bg-slate-900 p-4 text-slate-200 lg:block">
          <div className="border-b border-white/10 pb-4 text-lg font-semibold text-white">Automatey Manage</div>
          <div className="mt-4 grid gap-1">
            {navItems.map(item => {
              const to = item === "Service Board" ? "/service-board" : "#";
              const isDisabled = to === "#";

              if (isDisabled) {
                return (
                  <button key={item} type="button" className="rounded-md px-3 py-2 text-left text-sm text-slate-400">
                    {item}
                  </button>
                );
              }

              return (
                <NavLink
                  key={item}
                  to={to}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-left text-sm ${
                      isActive ? "bg-sky-700 text-white" : "text-slate-300 hover:bg-white/10"
                    }`
                  }
                >
                  {item}
                </NavLink>
              );
            })}
          </div>
        </nav>

        <Outlet />
      </div>
    </div>
  );
}
