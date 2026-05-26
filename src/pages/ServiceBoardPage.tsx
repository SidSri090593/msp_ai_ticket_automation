import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { NewTicketModal } from "../components/NewTicketModal";
import { ServiceBoard } from "../components/ServiceBoard";
import { getTickets } from "../services/ticketApi";
import type { Ticket } from "../types/ticket";

export function ServiceBoardPage() {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadTickets() {
    setIsLoading(true);
    setError(null);
    try {
      setTickets(await getTickets());
    } catch {
      setError("Could not load tickets from the backend.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadTickets();
  }, []);

  if (isLoading) {
    return <main className="p-6 text-sm text-slate-600">Loading service board...</main>;
  }

  if (error) {
    return <main className="p-6 text-sm text-rose-700">{error}</main>;
  }

  return (
    <>
      <ServiceBoard
        tickets={tickets}
        onOpenTicket={ticketId => navigate(`/tickets/${ticketId}`)}
        onCreateTicket={() => setIsCreatingTicket(true)}
      />
      {isCreatingTicket && (
        <NewTicketModal
          onClose={() => setIsCreatingTicket(false)}
          onCreated={ticket => {
            setIsCreatingTicket(false);
            navigate(`/tickets/${ticket.id}`);
          }}
        />
      )}
    </>
  );
}
