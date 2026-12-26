"use client";

import { useState } from "react";
import { Cpu, FileText, Search, Sparkles } from "lucide-react";

const QA_SAMPLES = [
  {
    q: "What is our enterprise SLA and refund policy?",
    a: "Enterprise workspaces include a 99.95% uptime SLA with 24-hour priority response. Annual contracts support pro-rated adjustments within 30 days [Source: Enterprise_SLA_2026.pdf, Sec 4.2].",
    latency: "0.74s",
    chunks: 4,
  },
  {
    q: "How are customer PDFs isolated per tenant?",
    a: "Each tenant namespace uses strict metadata filtering plus PostgreSQL pgvector RLS rules so vector queries never cross organization boundaries [Source: Security_Architecture.md, Sec 2.1].",
    latency: "0.81s",
    chunks: 3,
  },
  {
    q: "Which Stripe webhook events trigger Pro upgrades?",
    a: "Plan provisioning listens to `checkout.session.completed` and `invoice.paid`, updating seat limits atomically inside FastAPI [Source: Billing_Spec.md, Sec 3.0].",
    latency: "0.68s",
    chunks: 5,
  },
];

export default function AiRagSaasDemo() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = QA_SAMPLES[activeIdx];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">
            <Cpu className="h-4 w-4" />
            DocuMind — AI SaaS &amp; RAG Workspace
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Private Knowledge-Base Chatbot &amp; SaaS Console
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Select a sample company question below to inspect cited RAG retrieval and SaaS metrics.
          </p>
        </div>

        <span className="rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-4 py-2 text-xs font-bold text-indigo-300">
          STRIPE PRO PLAN • ACTIVE
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Indexed Documents", val: "428 PDFs / Docs" },
          { label: "Median RAG Latency", val: current.latency },
          { label: "Retrieved Vector Chunks", val: `${current.chunks} Cited Matches` },
        ].map((card) => (
          <div key={card.label} className="rounded-xl border border-slate-800 bg-[#0B1221] p-5">
            <div className="text-xs font-semibold text-slate-400">{card.label}</div>
            <div className="text-2xl font-black text-indigo-400 mt-1.5">{card.val}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Sample Knowledge Queries
          </div>
          {QA_SAMPLES.map((item, idx) => (
            <button
              key={item.q}
              onClick={() => setActiveIdx(idx)}
              className={`w-full text-left rounded-xl border p-4 transition flex items-start gap-2.5 ${
                idx === activeIdx
                  ? "border-indigo-400 bg-indigo-950/30 text-white"
                  : "border-slate-800 bg-[#0B1221] text-slate-300 hover:border-slate-600"
              }`}
            >
              <Search className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
              <span className="text-xs font-semibold leading-relaxed">{item.q}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-slate-800 bg-[#0B1221] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span>Cited RAG Assistant Response</span>
            </div>
            <span className="text-xs font-mono text-emerald-400">
              Verified Citation • {current.latency}
            </span>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs font-semibold text-slate-300">
            Query: {current.q}
          </div>

          <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-5 text-sm text-slate-100 leading-relaxed">
            {current.a}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {["Enterprise_SLA_2026.pdf", "Security_Architecture.md", "Billing_Spec.md"].map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-mono text-slate-300"
              >
                <FileText className="h-3.5 w-3.5 text-indigo-400" />
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
