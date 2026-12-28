"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Calculator, CheckCircle2, Download, Github, Play, Sparkles, Webhook, Workflow } from "lucide-react";
import N8N_TEMPLATE from "../../../../templates/n8n_ai_lead_router_workflow.json";

type LeadPreset = {
  id: string;
  company: string;
  budget: string;
  source: string;
  message: string;
  score: number;
  intent: string;
  route: string;
};

const PRESETS: LeadPreset[] = [
  {
    id: "saas",
    company: "Northstar Logistics",
    budget: "$2,400",
    source: "Webflow Form Webhook",
    message: "Need n8n to sync HubSpot deals with WhatsApp alerts and auto-score inbound leads.",
    score: 94,
    intent: "High-Ticket B2B Automation",
    route: "CRM Priority Deal + Instant Telegram Alert",
  },
  {
    id: "rescue",
    company: "PromptFlow Founder",
    budget: "$650",
    source: "Stripe Failed Webhook",
    message: "Lovable prototype works locally but Stripe webhook and Supabase RLS fail in prod.",
    score: 88,
    intent: "Vibe-Code Rescue Sprint",
    route: "Fast-Track Audit Queue + Slack Notify",
  },
  {
    id: "low",
    company: "Generic Inquiry",
    budget: "$15",
    source: "Cold Directory",
    message: "Can you clone Amazon in 2 days for $15?",
    score: 18,
    intent: "Low-Fit / Unqualified",
    route: "Auto-Archive + Polite Template Reply",
  },
];

export default function N8nAutomationDemo() {
  const [selected, setSelected] = useState<LeadPreset>(PRESETS[0]);
  const [hoursPerWeek, setHoursPerWeek] = useState(12);
  const [hourlyCost, setHourlyCost] = useState(35);
  const [zapierMonthly, setZapierMonthly] = useState(149);

  const annualLaborSaved = hoursPerWeek * 52 * hourlyCost;
  const annualSaaSSaved = Math.max(0, zapierMonthly - 12) * 12;
  const totalSaved = annualLaborSaved + annualSaaSSaved;

  const downloadWorkflow = () => {
    const blob = new Blob([JSON.stringify(N8N_TEMPLATE, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai_lead_router_n8n.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">
            <Workflow className="h-4 w-4" />
            FlowPulse — n8n Pipeline &amp; ROI Calculator
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Automated AI Lead Qualification &amp; Cost Savings
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulate webhook routing, estimate annual Zapier + labor savings, and export the n8n template.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={downloadWorkflow}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-cyan-400 transition"
          >
            <Download className="h-4 w-4" />
            <span>Download n8n .json</span>
          </button>
          <a
            href="https://github.com/Ali-mahmoud830/n8n-production-blueprints"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-cyan-300 hover:border-cyan-400 hover:text-white transition"
          >
            <Github className="h-4 w-4" />
            <span>8 Free Blueprints</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Trigger Presets */}
      <div className="grid gap-4 md:grid-cols-3">
        {PRESETS.map((p) => {
          const active = selected.id === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setSelected(p)}
              className={`text-left rounded-xl border p-4 transition ${
                active
                  ? "border-cyan-400 bg-cyan-950/25 shadow-lg"
                  : "border-slate-800 bg-[#0B1221] hover:border-slate-600"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-white">{p.company}</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-cyan-500/15 px-2 py-0.5 text-[11px] font-bold text-cyan-300">
                  <Play className="h-3 w-3" /> Run
                </span>
              </div>
              <div className="text-xs text-slate-400 mb-2">
                {p.source} • Budget: <strong className="text-slate-200">{p.budget}</strong>
              </div>
              <p className="text-xs text-slate-300 line-clamp-2">{p.message}</p>
            </button>
          );
        })}
      </div>

      {/* Visual Node Graph */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-6">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-5">
          Live Execution Graph (4 Connected Nodes)
        </div>
        <div className="grid gap-4 md:grid-cols-4 items-center">
          {[
            { step: "Node 1: Webhook", name: selected.source, badge: "POST 200", icon: Webhook },
            { step: "Node 2: AI Scorer", name: `Score: ${selected.score}/100`, badge: "GPT-4o JSON", icon: Sparkles },
            { step: "Node 3: Logic Branch", name: selected.intent, badge: selected.score >= 70 ? ">= 70 PASS" : "< 70 SKIP", icon: Workflow },
            { step: "Node 4: Action", name: selected.route, badge: "SYNCED", icon: CheckCircle2 },
          ].map((node, idx) => {
            const Icon = node.icon;
            return (
              <div key={node.step} className="relative flex items-center gap-3">
                <div className="w-full rounded-xl border border-cyan-500/35 bg-slate-900/90 p-4">
                  <div className="flex items-center justify-between text-[11px] font-bold text-cyan-400 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Icon className="h-3.5 w-3.5" />
                      {node.step}
                    </span>
                    <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px]">
                      {node.badge}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-white leading-snug">{node.name}</div>
                </div>
                {idx < 3 && (
                  <ArrowRight className="hidden md:block h-5 w-5 text-cyan-500 shrink-0 -mr-2" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ROI Calculator + JSON Preview */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-6 space-y-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Calculator className="h-4 w-4 text-cyan-400" />
            <span>Interactive Automation ROI Calculator</span>
          </div>

          <div className="space-y-4">
            <label className="block text-xs text-slate-300">
              Manual hours automated / week: <strong className="text-cyan-400">{hoursPerWeek} hrs</strong>
              <input
                type="range"
                min={2}
                max={40}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full mt-1.5 accent-cyan-400"
              />
            </label>
            <label className="block text-xs text-slate-300">
              Team hourly rate: <strong className="text-cyan-400">${hourlyCost}/hr</strong>
              <input
                type="range"
                min={15}
                max={120}
                step={5}
                value={hourlyCost}
                onChange={(e) => setHourlyCost(Number(e.target.value))}
                className="w-full mt-1.5 accent-cyan-400"
              />
            </label>
            <label className="block text-xs text-slate-300">
              Current Zapier / Make monthly bill: <strong className="text-cyan-400">${zapierMonthly}/mo</strong>
              <input
                type="range"
                min={0}
                max={500}
                step={10}
                value={zapierMonthly}
                onChange={(e) => setZapierMonthly(Number(e.target.value))}
                className="w-full mt-1.5 accent-cyan-400"
              />
            </label>
          </div>

          <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-300">Estimated Annual Savings (vs. $12/mo VPS)</div>
              <div className="text-2xl font-black text-cyan-400 mt-0.5">
                ${totalSaved.toLocaleString()} / year
              </div>
            </div>
            <span className="rounded-lg bg-cyan-500/20 px-3 py-1 text-xs font-bold text-cyan-300">
              Self-Hosted n8n
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-6">
          <div className="text-xs font-bold text-cyan-300 mb-3">
            Structured AI Output + Downstream Action
          </div>
          <pre className="rounded-xl bg-slate-950 border border-slate-800 p-4 text-xs text-cyan-200 font-mono overflow-x-auto leading-relaxed">
{JSON.stringify(
  {
    company: selected.company,
    lead_score: selected.score,
    qualified: selected.score >= 70,
    classification: selected.intent,
    routed_action: selected.route,
    projected_annual_roi_usd: totalSaved,
  },
  null,
  2
)}
          </pre>
        </div>
      </div>
    </div>
  );
}
