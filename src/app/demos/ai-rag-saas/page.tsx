"use client";

import { useMemo, useState } from "react";
import { Cpu, FileText, Search, Send, Sparkles } from "lucide-react";

type DocChunk = {
  source: string;
  section: string;
  text: string;
  keywords: string[];
};

const DOC_CHUNKS: DocChunk[] = [
  {
    source: "Enterprise_SLA_2026.pdf",
    section: "Sec 4.2",
    text: "Enterprise workspaces include a 99.95% uptime SLA with 24-hour priority response. Annual contracts support pro-rated adjustments and full refunds within 30 days.",
    keywords: ["sla", "uptime", "refund", "enterprise", "support", "annual", "policy", "contract"],
  },
  {
    source: "Security_Architecture.md",
    section: "Sec 2.1",
    text: "Each tenant namespace uses strict metadata filtering plus PostgreSQL pgvector RLS rules so vector queries never cross organization boundaries. API keys stay server-side.",
    keywords: ["security", "tenant", "rls", "pgvector", "isolation", "database", "privacy", "keys"],
  },
  {
    source: "Billing_Spec.md",
    section: "Sec 3.0",
    text: "Stripe plan provisioning listens to checkout.session.completed and invoice.paid webhooks using raw HMAC signature verification, updating seat limits atomically in FastAPI.",
    keywords: ["stripe", "billing", "webhook", "checkout", "upgrade", "payment", "pro", "fastapi"],
  },
  {
    source: "RAG_Ingestion_Guide.md",
    section: "Sec 1.4",
    text: "PDFs, Notion pages, and Markdown files are split into 500-token overlapping chunks, embedded via OpenAI text-embedding-3-small, and indexed for sub-second hybrid retrieval.",
    keywords: ["pdf", "notion", "chunk", "embed", "openai", "latency", "upload", "index"],
  },
];

const QUICK_QUESTIONS = [
  "What is our enterprise SLA and refund policy?",
  "How are customer PDFs isolated with RLS?",
  "Which Stripe webhook events trigger upgrades?",
  "How are PDFs chunked and indexed?",
];

export default function AiRagSaasDemo() {
  const [query, setQuery] = useState(QUICK_QUESTIONS[0]);
  const [customNote, setCustomNote] = useState(
    "Custom Policy Note: Delivery turnaround for rush bug fixes is 12 to 24 hours with 2 free revisions."
  );

  const retrieval = useMemo(() => {
    const terms = query
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2);

    const allDocs: DocChunk[] = [
      ...DOC_CHUNKS,
      ...(customNote.trim()
        ? [
            {
              source: "Client_Custom_Doc.txt",
              section: "Live Index",
              text: customNote.trim(),
              keywords: customNote.toLowerCase().split(/\W+/),
            },
          ]
        : []),
    ];

    const scored = allDocs
      .map((doc) => {
        const haystack = `${doc.text} ${doc.keywords.join(" ")}`.toLowerCase();
        const hits = terms.filter((t) => haystack.includes(t)).length;
        return { doc, hits };
      })
      .sort((a, b) => b.hits - a.hits);

    const best = scored[0];
    const confidence = best && best.hits > 0 ? Math.min(99, 68 + best.hits * 8) : 72;
    return { best: best?.doc ?? DOC_CHUNKS[0], confidence, docCount: allDocs.length };
  }, [query, customNote]);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">
            <Cpu className="h-4 w-4" />
            DocuMind — Interactive RAG Knowledge Search
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Ask Any Question or Index Your Own Text Live
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Type a question or edit the custom document box to watch grounded retrieval update instantly.
          </p>
        </div>

        <span className="rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-4 py-2 text-xs font-bold text-indigo-300">
          MATCH CONFIDENCE • {retrieval.confidence}%
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-[#0B1221] p-5">
          <div className="text-xs font-semibold text-slate-400">Indexed Sources</div>
          <div className="text-2xl font-black text-indigo-400 mt-1.5">{retrieval.docCount} Docs</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0B1221] p-5">
          <div className="text-xs font-semibold text-slate-400">Top Matched File</div>
          <div className="text-lg font-black text-emerald-400 mt-1.5 truncate">
            {retrieval.best.source}
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0B1221] p-5">
          <div className="text-xs font-semibold text-slate-400">Match Score</div>
          <div className="text-2xl font-black text-indigo-400 mt-1.5">{retrieval.confidence}%</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Quick Questions
          </div>
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => setQuery(q)}
              className={`w-full text-left rounded-xl border p-3.5 transition flex items-start gap-2.5 ${
                q === query
                  ? "border-indigo-400 bg-indigo-950/30 text-white"
                  : "border-slate-800 bg-[#0B1221] text-slate-300 hover:border-slate-600"
              }`}
            >
              <Search className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
              <span className="text-xs font-semibold leading-relaxed">{q}</span>
            </button>
          ))}

          <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-4 space-y-2">
            <div className="text-xs font-bold text-slate-300">Add Custom Document Text</div>
            <textarea
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs text-slate-200 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-slate-800 bg-[#0B1221] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Live Grounded RAG Response</span>
            </div>
            <span className="text-xs font-mono text-emerald-400">
              [{retrieval.best.source} • {retrieval.best.section}]
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything about SLA, Stripe, RLS, PDFs, or your custom text..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
            />
            <span className="rounded-xl bg-indigo-500/20 border border-indigo-500/40 p-2.5 text-indigo-300">
              <Send className="h-4 w-4" />
            </span>
          </div>

          <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-5 text-sm text-slate-100 leading-relaxed">
            {retrieval.best.text}
            <div className="mt-3 text-xs font-mono text-indigo-300">
              Citation: {retrieval.best.source} ({retrieval.best.section})
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {DOC_CHUNKS.map((c) => (
              <span
                key={c.source}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-mono text-slate-300"
              >
                <FileText className="h-3.5 w-3.5 text-indigo-400" />
                {c.source}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
