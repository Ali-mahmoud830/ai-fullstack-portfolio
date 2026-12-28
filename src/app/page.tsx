import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Github,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

const METRICS = [
  { label: "AI Prototypes Hardened", value: "30+", sub: "Lovable • Bolt • Cursor • v0" },
  { label: "Automation Pipelines", value: "45+", sub: "n8n • Python • Webhooks" },
  { label: "Avg. Turnaround", value: "24–48h", sub: "Audit to Production Ship" },
  { label: "Production Uptime", value: "99.9%", sub: "Vercel • Railway • VPS" },
];

const DEMOS = [
  {
    href: "/demos/vibe-rescue",
    tag: "Live Security Scanner",
    title: "RescueOps — Paste & Audit Your Own AI Code",
    desc: "Paste any .env, SQL schema, or Next.js snippet to detect leaked client keys, missing Supabase RLS policies, and Stripe webhook bugs in real time.",
    stack: ["Next.js 15", "TypeScript", "Supabase RLS", "Stripe API"],
    icon: ShieldCheck,
    stat: "Interactive Scanner",
  },
  {
    href: "/demos/n8n-automation",
    tag: "ROI + Workflow Builder",
    title: "FlowPulse — n8n Lead Router & Savings Calculator",
    desc: "Test live webhook-to-OpenAI routing, calculate annual Zapier savings, and download an importable n8n workflow JSON template.",
    stack: ["n8n", "Python FastAPI", "OpenAI / Gemini", "Webhooks"],
    icon: Workflow,
    stat: "Exportable .json",
  },
  {
    href: "/demos/telegram-scraper",
    tag: "Bot & Scraper Sandbox",
    title: "TelePulse — Custom Bot Builder & CSV Extractor",
    desc: "Add your own Telegram bot commands, test replies live in the chat simulator, and download clean CSV lead exports.",
    stack: ["Python", "Playwright", "Telegram Bot API", "Mini Apps"],
    icon: Bot,
    stat: "Live CSV Download",
  },
  {
    href: "/demos/ai-rag-saas",
    tag: "Live RAG Search",
    title: "DocuMind — Test Private Document AI Retrieval",
    desc: "Ask your own questions or index custom text to see real chunk-matching, confidence scoring, and source-cited answers.",
    stack: ["Next.js", "FastAPI", "Vector RAG", "Tailwind CSS"],
    icon: Cpu,
    stat: "Custom Query Chat",
  },
];

const SKILL_PILLARS = [
  {
    icon: Wrench,
    title: "AI Prototype Rescue & Security",
    skills: ["Lovable / Bolt.new / Cursor Fixes", "Supabase RLS Policies", "Auth & Role Gating", "Vercel CI/CD & TypeScript"],
    solves: "Stops endless AI prompt loops, closes exposed database tables, and gets stuck MVPs live safely.",
  },
  {
    icon: Workflow,
    title: "Workflow & API Automation",
    skills: ["Self-Hosted n8n Workflows", "Python Automation & Cron", "Stripe / Webhook Sync", "OpenAI & Gemini Structured JSON"],
    solves: "Replaces expensive Zapier setups and eliminates manual CRM, email, and WhatsApp/Telegram copy-paste.",
  },
  {
    icon: Code2,
    title: "Full-Stack SaaS & RAG AI",
    skills: ["Next.js 15 & React 19", "FastAPI & Django Backends", "pgvector / PDF RAG Chat", "Stripe Billing & Subscriptions"],
    solves: "Delivers fast, mobile-ready customer dashboards and private AI assistants trained on business docs.",
  },
  {
    icon: Database,
    title: "Bots & Browser Data Extraction",
    skills: ["Telegram Bots & Mini Apps", "Playwright JS Scrapers", "SQLite / PostgreSQL Pipelines", "CSV / Excel / API Exports"],
    solves: "Captures real-time market, lead, and pricing data automatically and delivers instant alerts on Telegram.",
  },
];

const CASE_STUDIES = [
  {
    tag: "Vibe-Code Rescue",
    title: "AI Invoice SaaS (Next.js + Supabase)",
    before: "Stuck in Bolt.new bug loop: public anon key exposed 1,200+ invoices, Stripe webhooks returned 500, and Vercel build failed.",
    after: "Locked 6 tables with auth.uid() RLS, moved AI keys to server routes, verified raw Stripe HMAC signatures, shipped in 18 hours.",
    impact: "0 Security Leaks • Live in 18h",
  },
  {
    tag: "Workflow Automation",
    title: "B2B Lead Scoring & Telegram Alert Hub",
    before: "Sales team spent 18+ hours/week manually qualifying webform inquiries and paid $189/mo for brittle Zapier zaps.",
    after: "Built self-hosted 4-node n8n + GPT-4o pipeline scoring intent in 0.4s and pushing hot leads directly to CRM & Telegram.",
    impact: "$2,100+ Saved / Year",
  },
  {
    tag: "Data & Bot Engine",
    title: "Automated Directory Scraper & Bot Console",
    before: "Marketing team manually copied creator contacts across 40+ pages daily with duplicate spreadsheets and missed follow-ups.",
    after: "Engineered async Playwright extractor + SQLite deduplication + Telegram control panel exporting verified leads in 1 click.",
    impact: "500+ Verified Leads / Day",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0B1221] via-[#0D1526] to-[#08101C] p-8 sm:p-12 shadow-2xl">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AVAILABLE FOR GLOBAL PROJECTS • FIVERR &amp; DIRECT CONTRACTS</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-[1.08]">
            Rescuing Broken AI Apps &amp; Building{" "}
            <span className="text-emerald-400">Production Automation Systems.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            I am <strong className="text-white">Ali Mahmoud</strong>, a Full-Stack &amp; AI
            Automation Engineer. Test my interactive tools below—paste your code into the{" "}
            <span className="text-emerald-300 font-semibold">Live Security Scanner</span>, test
            custom <span className="text-cyan-300 font-semibold">n8n ROI &amp; Bots</span>, or run
            queries on the <span className="text-indigo-300 font-semibold">RAG Workspace</span>.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/demos/vibe-rescue"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
            >
              <Zap className="h-4 w-4" />
              <span>Try Live Security Scanner</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://www.fiverr.com/ali_mahmoud3"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-5 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-900/40 transition"
            >
              <span>Order on Fiverr</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Ali-mahmoud830/n8n-production-blueprints"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-950/25 px-5 py-3 text-sm font-semibold text-cyan-300 hover:border-cyan-400 hover:text-white transition"
            >
              <Workflow className="h-4 w-4" />
              <span>8 Free n8n Blueprints</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Ali-mahmoud830/ai-fullstack-portfolio"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition"
            >
              <Github className="h-4 w-4" />
              <span>Portfolio Source</span>
            </a>
          </div>
        </div>
      </section>

      {/* Credibility Metrics Bar */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-slate-800 bg-[#0B1221] p-5 flex flex-col justify-between"
          >
            <div className="text-xs font-semibold text-slate-400">{m.label}</div>
            <div className="text-3xl font-black text-emerald-400 mt-1">{m.value}</div>
            <div className="text-[11px] text-slate-500 mt-1">{m.sub}</div>
          </div>
        ))}
      </section>

      {/* Interactive Tools Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-white">
              Interactive Diagnostic &amp; Engineering Tools
            </h2>
            <p className="text-sm text-slate-400">
              Not static mockups—test real scanners, calculators, bot builders, and RAG search live.
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-400">4 Live Interactive Apps</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {DEMOS.map((demo) => {
            const Icon = demo.icon;
            return (
              <Link
                key={demo.href}
                href={demo.href}
                className="group rounded-2xl border border-slate-800 bg-[#0D1526]/90 p-6 hover:border-emerald-500/50 transition flex flex-col justify-between gap-5 shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800/90 px-3 py-1 text-xs font-bold text-emerald-300">
                      <Icon className="h-3.5 w-3.5" />
                      {demo.tag}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{demo.stat}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition">
                    {demo.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{demo.desc}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {demo.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-300 border border-slate-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition">
                    Launch Tool <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Specialized Skills Matrix */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-white">
            Core Engineering Skills &amp; Problems Solved
          </h2>
          <p className="text-sm text-slate-400">
            Every skill below maps directly to measurable business speed, security, and ROI.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-800 bg-[#0B1221] p-6 space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-emerald-300/90 border-t border-slate-800 pt-3 leading-relaxed">
                  <strong className="text-emerald-400">Client Outcome:</strong> {pillar.solves}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Before / After Case Studies */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-extrabold text-white">
            Recent Rescue &amp; Automation Case Studies
          </h2>
          <p className="text-sm text-slate-400">
            How messy prototypes and manual bottlenecks get transformed into reliable production apps.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.title}
              className="rounded-2xl border border-slate-800 bg-[#0D1526] p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-bold text-cyan-300">
                    {cs.tag}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-400">
                    {cs.impact}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{cs.title}</h3>
                <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3 text-xs text-slate-300">
                  <span className="font-bold text-rose-400 block mb-1">Before:</span>
                  {cs.before}
                </div>
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-3 text-xs text-slate-200">
                  <span className="font-bold text-emerald-400 block mb-1">After:</span>
                  {cs.after}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-[#0B1922] via-[#0D1526] to-[#0B1221] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Layers className="h-4 w-4" />
            <span>READY TO FIX OR LAUNCH YOUR PROJECT?</span>
          </div>
          <h2 className="text-2xl font-black text-white">
            Send your repo, error log, or workflow idea for a clear 24-hour action plan.
          </h2>
          <p className="text-sm text-slate-400">
            Available via Fiverr with full buyer protection and reusable production templates on GitHub.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://www.fiverr.com/ali_mahmoud3"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Message on Fiverr</span>
          </a>
          <a
            href="https://github.com/Ali-mahmoud830/n8n-production-blueprints"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:border-slate-500 transition"
          >
            <Github className="h-4 w-4" />
            <span>n8n Blueprints Repo</span>
          </a>
        </div>
      </section>
    </div>
  );
}
