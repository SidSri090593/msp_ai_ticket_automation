import { AlertTriangle, BadgeCheck, MessageSquarePlus, RefreshCcw, ThumbsDown, ThumbsUp } from "lucide-react";
import type { TicketAnalysis } from "../types/ticket";
import { CopyButton } from "./CopyButton";

interface AIRecommendationCardProps {
  analysis: TicketAnalysis;
  onRegenerate: () => void;
  onInsertNote: () => void;
  onFeedback: (value: "useful" | "not-useful") => void;
  feedback?: "useful" | "not-useful";
}

export function AIRecommendationCard({
  analysis,
  onRegenerate,
  onInsertNote,
  onFeedback,
  feedback
}: AIRecommendationCardProps) {
  const confidencePercent = Math.round(analysis.confidence * 100);

  return (
    <article className="rounded-lg border border-sky-200 bg-white shadow-panel">
      <div className="border-b border-sky-100 bg-sky-50 px-4 py-3">
        <div className="flex items-start gap-3">
          <BadgeCheck className="mt-0.5 h-5 w-5 text-sky-700" />
          <div>
            <h3 className="text-sm font-semibold text-slate-950">AI has found a possible solution for this ticket.</h3>
            <p className="mt-1 text-xs text-slate-600">Review before adding notes or taking action.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-4">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {analysis.category}
          </span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            {confidencePercent}% confidence
          </span>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Detected intent</p>
          <p className="mt-1 text-sm font-medium text-slate-900">{analysis.intent}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Summary</p>
          <p className="mt-1 text-sm leading-6 text-slate-700">{analysis.summary}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Possible resolution</p>
          <p className="mt-1 text-sm leading-6 text-slate-700">{analysis.possibleSolution}</p>
        </div>

        <section>
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Troubleshooting guide</p>
          <ol className="mt-2 grid gap-2 text-sm text-slate-700">
            {analysis.troubleshootingSteps.map((step, index) => (
              <li key={step} className="flex gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Questions to ask</p>
          <ul className="mt-2 grid gap-2 text-sm text-slate-700">
            {analysis.questionsToAsk.map(question => (
              <li key={question} className="rounded-md bg-slate-50 p-2">
                {question}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-normal text-slate-500">Suggested ticket note</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{analysis.suggestedTicketNote}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton value={analysis.suggestedTicketNote} label="Copy note" />
            <button
              type="button"
              onClick={onInsertNote}
              className="inline-flex items-center gap-2 rounded-md bg-sky-700 px-3 py-2 text-sm font-semibold text-white hover:bg-sky-800"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Insert note
            </button>
          </div>
        </section>

        <section className="flex gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-semibold">Escalation path</p>
            <p className="mt-1 leading-6">{analysis.escalationPath}</p>
          </div>
        </section>

        <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onRegenerate}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <RefreshCcw className="h-4 w-4" />
            Regenerate
          </button>
          <button
            type="button"
            onClick={() => onFeedback("useful")}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
              feedback === "useful" ? "bg-emerald-600 text-white" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <ThumbsUp className="h-4 w-4" />
            Useful
          </button>
          <button
            type="button"
            onClick={() => onFeedback("not-useful")}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium ${
              feedback === "not-useful" ? "bg-rose-600 text-white" : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <ThumbsDown className="h-4 w-4" />
            Not useful
          </button>
        </div>
      </div>
    </article>
  );
}
