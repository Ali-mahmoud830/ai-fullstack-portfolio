"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, RefreshCw, ShieldCheck, Terminal } from "lucide-react";

type CheckItem = {
  id: string;
  title: string;
  brokenDetail: string;
  fixedDetail: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
};

const AUDIT_ITEMS: CheckItem[] = [
  {
    id: "rls",
    title: "Supabase Row-Level Security (RLS)",
    brokenDetail: "Public anon key exposes 1,240 user invoices in `public.invoices` (rls_enabled = false).",
    fixedDetail: "Enabled RLS + strict `auth.uid() = user_id` policies across all 6 tables.",
    severity: "CRITICAL",
  },
  {
    id: "keys",
    title: "OpenAI / Stripe Secret Key Isolation",
    brokenDetail: "`NEXT_PUBLIC_OPENAI_KEY` bundled in browser JS chunk; visible in DevTools Network tab.",
    fixedDetail: "Moved secrets to server-only `/api/invoices/generate` route with Zod rate limiting.",
    severity: "CRITICAL",
  },
  {
    id: "stripe",
    title: "Stripe Checkout & Webhook Signature",
    brokenDetail: "Webhook returns 500 `No signatures found` due to JSON-parsed body breaking HMAC check.",
    fixedDetail: "Switched to `req.text()` raw body verification + idempotent order fulfillment.",
    severity: "HIGH",
  },
  {
    id: "build",
    title: "Next.js Production Build & Hydration",
    brokenDetail: "Vercel build fails on 14 TypeScript `any` errors and unguarded `window` SSR access.",
    fixedDetail: "0 TypeScript errors, strict types enabled, clean `next build` verified.",
    severity: "MEDIUM",
  },
];

export default function VibeRescueDemo() {
  const [hardened, setHardened] = useState(true);
  const [scanning, setScanning] = useState(false);

  const runScan = () => {
    setScanning(true);
    setTimeout(() => {
      setHardened((prev) => !prev);
      setScanning(false);
    }, 550);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
            <ShieldCheck className="h-4 w-4" />
            RescueOps — Vibe-Code Audit Console
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Lovable / Bolt.new / Cursor App Rescue
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Toggle between the broken AI-generated state and the production-hardened deployment.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runScan}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
          >
            <RefreshCw className={`h-4 w-4 ${scanning ? "animate-spin" : ""}`} />
            <span>{hardened ? "Simulate Broken AI State" : "Run Production Hardening"}</span>
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Security Score",
            val: hardened ? "98 / 100" : "24 / 100",
            tone: hardened ? "text-emerald-400" : "text-rose-400",
          },
          {
            label: "Supabase RLS Tables",
            val: hardened ? "6 / 6 Protected" : "0 / 6 Exposed",
            tone: hardened ? "text-emerald-400" : "text-amber-400",
          },
          {
            label: "TypeScript Errors",
            val: hardened ? "0 Errors" : "14 Errors",
            tone: hardened ? "text-emerald-400" : "text-rose-400",
          },
          {
            label: "Vercel Deployment",
            val: hardened ? "READY (200 OK)" : "FAILED (Exit 1)",
            tone: hardened ? "text-cyan-400" : "text-rose-400",
          },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-slate-800 bg-[#0B1221] p-5">
            <div className="text-xs font-semibold text-slate-400">{m.label}</div>
            <div className={`text-2xl font-black mt-2 ${m.tone}`}>{m.val}</div>
          </div>
        ))}
      </div>

      {/* Audit Checklist + Diff */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-3">
          {AUDIT_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-4 transition ${
                hardened
                  ? "border-emerald-500/30 bg-emerald-950/15"
                  : "border-rose-500/35 bg-rose-950/15"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 font-bold text-white text-sm">
                  {hardened ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                  )}
                  <span>{item.title}</span>
                </div>
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                    hardened
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  {hardened ? "SECURED" : item.severity}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pl-6">
                {hardened ? item.fixedDetail : item.brokenDetail}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0B1221] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Terminal className="h-4 w-4 text-emerald-400" />
              <span>{hardened ? "Hardened Server Route (After)" : "Client Vulnerability (Before)"}</span>
            </div>

            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-[11px] leading-relaxed text-slate-200 font-mono">
              {hardened
                ? `// src/app/api/invoices/route.ts
import { createServerClient } from "@/lib/supabase";

export async function POST(req: Request) {
  const { user } = await requireAuth(req);
  const body = InvoiceSchema.parse(await req.json());
  const key = process.env.OPENAI_SECRET_KEY; // Server-only
  const invoice = await generateSecureInvoice(user.id, body, key);
  return Response.json({ ok: true, invoice });
}`
                : `// Broken AI-generated Client Component
const openaiKey = process.env.NEXT_PUBLIC_OPENAI_KEY; // EXPOSED!

async function handleGenerate() {
  // Bypasses auth + leaks API key in browser
  await fetch("https://api.openai.com/v1/chat/completions", {
    headers: { Authorization: "Bearer " + openaiKey }
  });
}`}
            </pre>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 flex items-center gap-3">
            <Lock className="h-5 w-5 text-emerald-400 shrink-0" />
            <div className="text-xs text-slate-300">
              Zero exposed keys, verified Supabase RLS, and clean production CI/CD ready for real
              paying customers.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
