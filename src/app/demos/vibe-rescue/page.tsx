"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, Lock, ShieldCheck, Sparkles, Terminal } from "lucide-react";

type Finding = {
  severity: "CRITICAL" | "HIGH" | "PASS";
  title: string;
  detail: string;
  fixSnippet: string;
};

const SAMPLES: { label: string; code: string }[] = [
  {
    label: "Exposed .env & Client AI Call",
    code: `NEXT_PUBLIC_OPENAI_KEY=sk-proj-9482abc123exposed
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
// Client component fetching OpenAI directly
await fetch("https://api.openai.com/v1/chat/completions", {
  headers: { Authorization: "Bearer " + process.env.NEXT_PUBLIC_OPENAI_KEY }
});`,
  },
  {
    label: "Missing Supabase RLS SQL",
    code: `CREATE TABLE public.invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  amount numeric,
  status text
);
-- Warning: Table created without row-level protection!`,
  },
  {
    label: "Broken Stripe Webhook",
    code: `export async function POST(req: Request) {
  const body = await req.json(); // Breaks raw HMAC signature verification!
  const event = stripe.webhooks.constructEvent(body, sig, secret);
  return Response.json({ ok: true });
}`,
  },
];

function analyzeSnippet(input: string): Finding[] {
  const text = input.trim();
  if (!text) return [];
  const findings: Finding[] = [];

  if (/NEXT_PUBLIC_.*(SECRET|OPENAI|STRIPE|SERVICE_ROLE|API_KEY|TOKEN)/i.test(text) || /sk-[a-zA-Z0-9]{10,}/.test(text)) {
    findings.push({
      severity: "CRITICAL",
      title: "Secret / API Key Exposed to Browser Bundle",
      detail: "Variables prefixed with NEXT_PUBLIC_ or raw `sk-...` tokens are shipped inside public client JS chunks.",
      fixSnippet: `// Move to server-only .env (no NEXT_PUBLIC_)\nOPENAI_API_KEY=sk-...\n// Call inside /src/app/api/generate/route.ts only`,
    });
  }

  if (/api\.openai\.com|api\.anthropic\.com/i.test(text) && !/NextResponse|Request\)/i.test(text)) {
    findings.push({
      severity: "CRITICAL",
      title: "Direct LLM API Call from Frontend Client",
      detail: "Calling AI providers from browser code lets attackers extract your key and run up unlimited billing.",
      fixSnippet: `// Frontend calls your internal endpoint:\nawait fetch("/api/ai/generate", { method: "POST", body: JSON.stringify(payload) });`,
    });
  }

  const uncommentedSql = text.replace(/--.*$/gm, "");
  if (/CREATE\s+TABLE/i.test(uncommentedSql) && !/ENABLE\s+ROW\s+LEVEL\s+SECURITY/i.test(uncommentedSql)) {
    findings.push({
      severity: "CRITICAL",
      title: "Supabase Table Created Without Row-Level Security (RLS)",
      detail: "Anyone holding the public Supabase anon key can read or overwrite rows in this table.",
      fixSnippet: `ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;\nCREATE POLICY "owner_only" ON public.invoices FOR ALL USING (auth.uid() = user_id);`,
    });
  }

  if (/webhooks\.constructEvent/i.test(text) && /req\.json\(\)/i.test(text)) {
    findings.push({
      severity: "HIGH",
      title: "Stripe Webhook Parses JSON Before Signature Check",
      detail: "Passing `await req.json()` into `constructEvent` breaks raw payload hashing and causes 400/500 errors.",
      fixSnippet: `const rawBody = await req.text();\nconst event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET!);`,
    });
  }

  if (/dangerouslySetInnerHTML|eval\(/i.test(text)) {
    findings.push({
      severity: "HIGH",
      title: "Unsafe HTML / Dynamic Code Execution",
      detail: "Detected `dangerouslySetInnerHTML` or `eval()`, creating XSS injection risk in AI-rendered output.",
      fixSnippet: `// Sanitize markdown/HTML with DOMPurify or render structured React components instead.`,
    });
  }

  if (findings.length === 0) {
    findings.push({
      severity: "PASS",
      title: "No Common Client Leaks Detected in Snippet",
      detail: "No exposed `NEXT_PUBLIC_` secrets, unsafe webhook JSON parsing, or unguarded `CREATE TABLE` blocks found.",
      fixSnippet: `// Ready for full repo & Supabase pg_tables RLS verification on Fiverr.`,
    });
  }

  return findings;
}

export default function VibeRescueDemo() {
  const [codeInput, setCodeInput] = useState(SAMPLES[0].code);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const findings = useMemo(() => analyzeSnippet(codeInput), [codeInput]);
  const criticalCount = findings.filter((f) => f.severity === "CRITICAL" || f.severity === "HIGH").length;

  const copyFix = (snippet: string, idx: number) => {
    navigator.clipboard?.writeText(snippet);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
            <ShieldCheck className="h-4 w-4" />
            RescueOps — Live Static Security &amp; Bug Scanner
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Paste Your Lovable / Bolt / Cursor Code or .env
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Runs 100% locally in your browser to catch exposed keys, missing Supabase RLS, and webhook bugs.
          </p>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-bold">
          {criticalCount > 0 ? (
            <span className="text-rose-400">{criticalCount} Issue(s) Caught Live</span>
          ) : (
            <span className="text-emerald-400">Clean Snippet • Ready</span>
          )}
        </div>
      </div>

      {/* Preset Sample Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 mr-1">Load test case:</span>
        {SAMPLES.map((s) => (
          <button
            key={s.label}
            onClick={() => setCodeInput(s.code)}
            className="rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-500/60 hover:text-emerald-300 transition"
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Code Input */}
        <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <Terminal className="h-4 w-4 text-emerald-400" />
              <span>Paste .env, SQL, or TypeScript / Route Code Here</span>
            </div>
            <button
              onClick={() => setCodeInput("")}
              className="text-[11px] font-semibold text-slate-400 hover:text-white"
            >
              Clear
            </button>
          </div>
          <textarea
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            rows={12}
            placeholder="Paste your .env, Supabase SQL, or Next.js API route..."
            className="w-full rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200 focus:border-emerald-500 focus:outline-none leading-relaxed"
          />
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <Lock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>Zero network upload: analysis runs purely in client memory.</span>
          </div>
        </div>

        {/* Right: Findings + Copyable Fix */}
        <div className="space-y-3">
          {findings.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-8 text-center text-sm text-slate-400">
              Paste a code snippet or click a test preset to run the static audit.
            </div>
          ) : (
            findings.map((f, idx) => (
              <div
                key={f.title}
                className={`rounded-2xl border p-5 space-y-3 ${
                  f.severity === "PASS"
                    ? "border-emerald-500/35 bg-emerald-950/15"
                    : "border-rose-500/35 bg-rose-950/15"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    {f.severity === "PASS" ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                    )}
                    <span>{f.title}</span>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      f.severity === "PASS"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-rose-500/20 text-rose-300"
                    }`}
                  >
                    {f.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{f.detail}</p>
                <div className="relative rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="flex items-center justify-between text-[10px] font-bold text-emerald-400 mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> Recommended Production Fix
                    </span>
                    <button
                      onClick={() => copyFix(f.fixSnippet, idx)}
                      className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                    >
                      <Copy className="h-3 w-3" />
                      {copiedIdx === idx ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="overflow-x-auto font-mono text-[11px] text-emerald-200 leading-relaxed">
                    {f.fixSnippet}
                  </pre>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
