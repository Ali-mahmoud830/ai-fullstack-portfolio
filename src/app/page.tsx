import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Github,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const DEMOS = [
  {
    href: "/demos/vibe-rescue",
    tag: "Vibe-Code Rescue",
    title: "RescueOps — AI App Security & Bug Audit",
    desc: "Production-hardening console built for rescuing broken Lovable, Bolt.new, Cursor, and v0 prototypes: Supabase RLS audits, server key isolation, Stripe webhooks, and Vercel CI checks.",
    stack: ["Next.js 15", "TypeScript", "Supabase RLS", "Stripe API"],
    accent: "emerald",
    icon: ShieldCheck,
    stat: "4 Critical Leaks Fixed",
  },
  {
    href: "/demos/n8n-automation",
    tag: "Workflow Engineering",
    title: "FlowPulse — n8n & OpenAI Lead Router",
    desc: "Interactive webhook-to-AI pipeline simulator turning inbound forms into scored CRM records and instant Telegram alerts—eliminating Zapier overhead with clean JSON validation.",
    stack: ["n8n", "Python FastAPI", "OpenAI / Gemini", "Webhooks"],
    accent: "cyan",
    icon: Workflow,
    stat: "0.42s Pipeline Latency",
  },
  {
    href: "/demos/telegram-scraper",
    tag: "Bots & Scrapers",
    title: "TelePulse — Telegram Bot & Playwright Scraper",
    desc: "Split-screen SaaS control panel combining a live interactive Telegram inline-menu simulator with a headless Playwright JS scraper exporting clean CSV/JSON feeds.",
    stack: ["Python", "Playwright", "Telegram Bot API", "Mini Apps"],
    accent: "sky",
    icon: Bot,
    stat: "1,482 Records Synced",
  },
  {
    href: "/demos/ai-rag-saas",
    tag: "Full-Stack AI SaaS",
    title: "DocuMind — RAG Knowledge & SaaS Console",
    desc: "Enterprise knowledge workspace enabling instant cited answers over indexed PDFs and API docs, paired with SaaS MRR analytics and Stripe subscription gating.",
    stack: ["Next.js", "FastAPI", "Vector RAG", "Tailwind CSS"],
    accent: "indigo",
    icon: Cpu,
    stat: "420+ Docs Indexed",
  },
];

const STACK = [
  "Next.js 15",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "Django",
  "Supabase RLS",
  "n8n Workflows",
  "OpenAI & Gemini API",
  "Telegram Bots",
  "Playwright",
];

export default function HomePage() {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0B1221] via-[#0D1526] to-[#08101C] p-8 sm:p-12 shadow-2xl">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AVAILABLE FOR GLOBAL FREELANCE PROJECTS • 24H RESPONSE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-[1.08]">
            Turning Broken AI Prototypes &amp; Ideas into{" "}
            <span className="text-emerald-400">Production Software.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            I am <strong className="text-white">Ali Mahmoud</strong>, a Full-Stack &amp; AI
            Automation Developer. I rescue Lovable, Bolt.new, and Cursor apps, build custom n8n
            pipelines, ship Telegram bots &amp; scrapers, and architect scalable Next.js + Python
            SaaS products.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/demos/vibe-rescue"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
            >
              <Zap className="h-4 w-4" />
              <span>Launch Interactive Demos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://github.com/Ali-mahmoud830"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Profile</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-3">
            {STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Live Demos Grid */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Interactive Engineering Demos</h2>
            <p className="text-sm text-slate-400">
              Click any live project console below to test workflows, security scans, and UI states.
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
                    Open Demo <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="rounded-2xl border border-slate-800 bg-[#0B1221] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white mb-5">How Client Projects Are Delivered</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              step: "01. Root-Cause Audit",
              text: "Full read-only inspection of repository, database policies (RLS), API endpoints, and failing server logs before touching code.",
            },
            {
              step: "02. Clean Engineering",
              text: "Type-safe TypeScript / Next.js and structured Python code with server-side secret isolation and resilient error handling.",
            },
            {
              step: "03. Tested Production Ship",
              text: "Verified build, clean Vercel or VPS deployment, webhook checks, and clear handover notes for zero downtime.",
            },
          ].map((item) => (
            <div key={item.step} className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-400 mb-2">
                <CheckCircle2 className="h-4 w-4" />
                {item.step}
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
