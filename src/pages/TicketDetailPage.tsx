import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AIAssistantPanel } from "../components/AIAssistantPanel";
import { ActivityLog } from "../components/ActivityLog";
import { NewTicketModal } from "../components/NewTicketModal";
import { TicketDescription } from "../components/TicketDescription";
import { TicketDetailsPanel } from "../components/TicketDetailsPanel";
import { TicketHeader } from "../components/TicketHeader";
import { addTicketNote, analyzeTicket, getTicket, getTickets } from "../services/ticketApi";
import type { Ticket, TicketAnalysis } from "../types/ticket";

export function TicketDetailPage() {
  const navigate = useNavigate();
  const { ticketId } = useParams();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [analysis, setAnalysis] = useState<TicketAnalysis | null>(null);
  const [isTicketLoading, setIsTicketLoading] = useState(true);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"useful" | "not-useful" | undefined>();
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);

  async function loadTicket() {
    if (!ticketId) return;

    setIsTicketLoading(true);
    setError(null);
    try {
      const [ticketResult, ticketList] = await Promise.all([getTicket(ticketId), getTickets()]);
      setTicket(ticketResult);
      setTickets(ticketList);
    } catch {
      setError("Could not load this ticket from the backend.");
    } finally {
      setIsTicketLoading(false);
    }
  }

  async function runAnalysis(ticketToAnalyze = ticket) {
    if (!ticketToAnalyze) return;

    setIsAnalysisLoading(true);
    setAnalysisError(null);
    setFeedback(undefined);
    try {
      setAnalysis(await analyzeTicket(ticketToAnalyze));
    } catch {
      setAnalysis(null);
      setAnalysisError("The backend analyzer could not process this ticket.");
    } finally {
      setIsAnalysisLoading(false);
    }
  }

  async function insertSuggestedNote() {
    if (!ticket || !analysis) return;

    const updatedTicket = await addTicketNote(ticket.id, analysis.suggestedTicketNote);
    setTicket(updatedTicket);
  }

  useEffect(() => {
    loadTicket();
  }, [ticketId]);

  useEffect(() => {
    if (ticket) {
      runAnalysis(ticket);
    }
  }, [ticket?.id]);

  if (isTicketLoading) {
    return <main className="p-6 text-sm text-slate-600">Loading ticket...</main>;
  }

  if (error || !ticket) {
    return <main className="p-6 text-sm text-rose-700">{error || "Ticket not found."}</main>;
  }

  return (
    <main className="min-w-0">
      <TicketHeader
        tickets={tickets}
        selectedTicketId={ticket.id}
        onSelectTicket={selectedTicketId => navigate(`/tickets/${selectedTicketId}`)}
        onCreateTicket={() => setIsCreatingTicket(true)}
        onBackToBoard={() => navigate("/service-board")}
      />

      <div className="grid gap-4 p-4 xl:grid-cols-[minmax(0,1fr)_460px]">
        <div className="grid gap-4">
          <TicketDetailsPanel ticket={ticket} />
          <TicketDescription ticket={ticket} notes={ticket.internalNotes} />
          <ActivityLog activity={ticket.activity} />
        </div>

        <AIAssistantPanel
          analysis={analysis}
          isLoading={isAnalysisLoading}
          error={analysisError}
          feedback={feedback}
          onRegenerate={() => runAnalysis()}
          onInsertNote={insertSuggestedNote}
          onFeedback={setFeedback}
        />
      </div>

      {isCreatingTicket && (
        <NewTicketModal
          onClose={() => setIsCreatingTicket(false)}
          onCreated={createdTicket => {
            setIsCreatingTicket(false);
            navigate(`/tickets/${createdTicket.id}`);
          }}
        />
      )}
    </main>
  );
}
