import { Bot, Loader2, Sparkles } from "lucide-react";
import type { TicketAnalysis } from "../types/ticket";
import { AIRecommendationCard } from "./AIRecommendationCard";

interface AIAssistantPanelProps {
  analysis: TicketAnalysis | null;
  isLoading: boolean;
  error: string | null;
  feedback?: "useful" | "not-useful";
  onRegenerate: () => void;
  onInsertNote: () => void;
  onFeedback: (value: "useful" | "not-useful") => void;
}

export function AIAssistantPanel({
  analysis,
  isLoading,
  error,
  feedback,
  onRegenerate,
  onInsertNote,
  onFeedback
}: AIAssistantPanelProps) {
  return (
    <aside className="flex min-h-[640px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel">
      <div className="bg-slate-950 px-4 py-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-600">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-normal text-slate-300">AI Assistant</p>
              <h2 className="text-lg font-semibold">Ticket Copilot</h2>
            </div>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">Mock AI</span>
        </div>
      </div>

      <div className="border-b border-slate-200 bg-sky-50 px-4 py-3">
        <div className="flex gap-2 text-sm text-sky-900">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
          <p>Analyzes ticket details and recommends next actions for the engineer.</p>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {isLoading && (
          <div className="flex min-h-[360px] items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50">
            <div className="text-center">
              <Loader2 className="mx-auto h-7 w-7 animate-spin text-sky-700" />
              <p className="mt-3 text-sm font-medium text-slate-700">Analyzing ticket context...</p>
            </div>
          </div>
        )}

        {error && !isLoading && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <p className="font-semibold">Analysis failed</p>
            <p className="mt-1">{error}</p>
            <button
              type="button"
              onClick={onRegenerate}
              className="mt-3 rounded-md bg-rose-700 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-800"
            >
              Try again
            </button>
          </div>
        )}

        {analysis && !isLoading && !error && (
          <AIRecommendationCard
            analysis={analysis}
            feedback={feedback}
            onRegenerate={onRegenerate}
            onInsertNote={onInsertNote}
            onFeedback={onFeedback}
          />
        )}
      </div>
    </aside>
  );
}
