"use client";

import { useState } from "react";
import { Bot, Database, Download, Send, Sparkles } from "lucide-react";

type ChatMsg = { sender: "bot" | "user"; text: string };

const SCRAPED_LEADS = [
  { name: "Apex SaaS Directory", category: "B2B Software", status: "Verified", records: 412 },
  { name: "EU E-Com Price Feed", category: "Retail Monitor", status: "Synced", records: 640 },
  { name: "Creator Outreach List", category: "YouTube + TG", status: "Exported", records: 430 },
];

export default function TelegramScraperDemo() {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: "bot",
      text: "Welcome to @TelePulseDemoBot! Tap a command button below to test live automation.",
    },
  ]);
  const [exportStatus, setExportStatus] = useState("1,482 Clean Records Ready");

  const runBotAction = (cmd: string, reply: string) => {
    setMessages((prev) => [...prev, { sender: "user", text: cmd }, { sender: "bot", text: reply }]);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            <Bot className="h-4 w-4" />
            TelePulse — Telegram Bot &amp; Scraper Suite
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Interactive Telegram Bot + Playwright Data Extractor
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Test the inline Telegram bot buttons on the left and inspect live scraper exports on the right.
          </p>
        </div>

        <button
          onClick={() => setExportStatus("Exported clean_leads_2026.csv (1,482 rows)")}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-sky-400 transition"
        >
          <Download className="h-4 w-4" />
          <span>Simulate CSV Export</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Telegram Bot Simulator */}
        <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400">
                <Send className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">@TelePulseDemoBot</div>
                <div className="text-[11px] text-emerald-400">bot • online</div>
              </div>
            </div>
            <span className="rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-300">
              python-telegram-bot v20
            </span>
          </div>

          <div className="space-y-3 min-h-[220px] max-h-[260px] overflow-y-auto pr-1">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-sky-600 text-white"
                      : "bg-slate-800/90 text-slate-200 border border-slate-700"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-slate-800 pt-3">
            <button
              onClick={() =>
                runBotAction(
                  "/status",
                  "3 Playwright workers active. 1,482 verified records synced in last 24h (0 errors)."
                )
              }
              className="rounded-lg border border-sky-500/30 bg-sky-500/10 py-2 text-xs font-bold text-sky-300 hover:bg-sky-500/20 transition"
            >
              /status — Worker Health
            </button>
            <button
              onClick={() =>
                runBotAction(
                  "/scrape_run",
                  "Queued Playwright scraper job #409. Instant Telegram summary will arrive in 18s."
                )
              }
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/20 transition"
            >
              /scrape_run — Start Job
            </button>
            <button
              onClick={() =>
                runBotAction(
                  "/ai_summary",
                  "AI Digest: Top 3 high-intent pricing drops detected across monitored SaaS listings."
                )
              }
              className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 py-2 text-xs font-bold text-indigo-300 hover:bg-indigo-500/20 transition"
            >
              /ai_summary — GPT Digest
            </button>
            <button
              onClick={() =>
                runBotAction(
                  "/plans",
                  "Mini App Checkout ready: Starter ($29/mo) & Agency ($99/mo) via Stripe/USDT."
                )
              }
              className="rounded-lg border border-slate-700 bg-slate-800/80 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700 transition"
            >
              /plans — Mini App Billing
            </button>
          </div>
        </div>

        {/* Right: Playwright Scraper Table */}
        <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Database className="h-4 w-4 text-sky-400" />
              <span>Playwright Extraction Feed</span>
            </div>
            <span className="text-xs font-semibold text-emerald-400">{exportStatus}</span>
          </div>

          <div className="space-y-3">
            {SCRAPED_LEADS.map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <div>
                  <div className="text-sm font-bold text-white">{row.name}</div>
                  <div className="text-xs text-slate-400">{row.category}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-sky-400">{row.records} rows</div>
                  <span className="inline-block rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs text-slate-300 flex items-start gap-2.5">
            <Sparkles className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
            <span>
              Includes headless Chromium JS rendering, proxy rotation hooks, SQLite/PostgreSQL
              deduplication, and instant Telegram alert delivery.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
