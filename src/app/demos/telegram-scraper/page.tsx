"use client";

import { useState } from "react";
import { Bot, Database, Download, Plus, Send, Sparkles } from "lucide-react";

type ChatMsg = { sender: "bot" | "user"; text: string };
type BotCommand = { cmd: string; reply: string };

const DEFAULT_COMMANDS: BotCommand[] = [
  {
    cmd: "/status",
    reply: "3 Playwright workers active. 1,482 verified records synced in last 24h (0 errors).",
  },
  {
    cmd: "/scrape_run",
    reply: "Queued Playwright scraper job #409. Instant Telegram summary will arrive in 18s.",
  },
  {
    cmd: "/ai_summary",
    reply: "AI Digest: Top 3 high-intent pricing drops detected across monitored SaaS listings.",
  },
  {
    cmd: "/plans",
    reply: "Mini App Checkout ready: Starter ($29/mo) & Agency ($99/mo) via Stripe/USDT.",
  },
];

const SCRAPED_LEADS = [
  { name: "Apex SaaS Directory", category: "B2B Software", status: "Verified", records: 412, email: "team@apexsaas.io" },
  { name: "EU E-Com Price Feed", category: "Retail Monitor", status: "Synced", records: 640, email: "ops@euretailfeed.eu" },
  { name: "Creator Outreach List", category: "YouTube + TG", status: "Exported", records: 430, email: "partners@creatorhub.co" },
];

export default function TelegramScraperDemo() {
  const [commands, setCommands] = useState<BotCommand[]>(DEFAULT_COMMANDS);
  const [newCmd, setNewCmd] = useState("/demo");
  const [newReply, setNewReply] = useState("Live booking link sent! Check your inline menu.");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: "bot",
      text: "Welcome to @TelePulseDemoBot! Tap a command or add your own custom command below.",
    },
  ]);

  const runBotAction = (cmd: string, reply: string) => {
    setMessages((prev) => [...prev, { sender: "user", text: cmd }, { sender: "bot", text: reply }]);
  };

  const addCustomCommand = () => {
    if (!newCmd.trim() || !newReply.trim()) return;
    const formatted = newCmd.startsWith("/") ? newCmd.trim() : `/${newCmd.trim()}`;
    const item = { cmd: formatted, reply: newReply.trim() };
    setCommands((prev) => [...prev, item]);
    runBotAction(item.cmd, item.reply);
    setNewCmd("");
    setNewReply("");
  };

  const downloadCsv = () => {
    const header = "Source,Category,Status,Records,SampleContact\n";
    const rows = SCRAPED_LEADS.map((r) => `${r.name},${r.category},${r.status},${r.records},${r.email}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "telepulse_leads_export.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0D1526] p-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400 mb-1">
            <Bot className="h-4 w-4" />
            TelePulse — Telegram Bot Builder &amp; CSV Extractor
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Custom Telegram Bot Sandbox + Playwright Data Export
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Add your own bot commands and test them live, or download a sample scraped CSV export.
          </p>
        </div>

        <button
          onClick={downloadCsv}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-sky-400 transition"
        >
          <Download className="h-4 w-4" />
          <span>Download CSV Export</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Telegram Bot Simulator + Command Builder */}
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

          <div className="space-y-3 min-h-[190px] max-h-[240px] overflow-y-auto pr-1">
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
            {commands.map((c) => (
              <button
                key={c.cmd}
                onClick={() => runBotAction(c.cmd, c.reply)}
                className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs font-bold text-sky-300 hover:bg-sky-500/20 transition truncate"
              >
                {c.cmd}
              </button>
            ))}
          </div>

          {/* Add Custom Bot Command */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2">
            <div className="text-[11px] font-bold text-slate-300">Add &amp; Test Your Own Command</div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                value={newCmd}
                onChange={(e) => setNewCmd(e.target.value)}
                placeholder="/command"
                className="sm:w-32 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-sky-500 focus:outline-none"
              />
              <input
                value={newReply}
                onChange={(e) => setNewReply(e.target.value)}
                placeholder="Bot reply message..."
                className="flex-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-sky-500 focus:outline-none"
              />
              <button
                onClick={addCustomCommand}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-400 transition"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
          </div>
        </div>

        {/* Right: Playwright Scraper Table */}
        <div className="rounded-2xl border border-slate-800 bg-[#0B1221] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Database className="h-4 w-4 text-sky-400" />
              <span>Playwright Extraction Feed</span>
            </div>
            <span className="text-xs font-semibold text-emerald-400">1,482 Clean Records</span>
          </div>

          <div className="space-y-3">
            {SCRAPED_LEADS.map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <div>
                  <div className="text-sm font-bold text-white">{row.name}</div>
                  <div className="text-xs text-slate-400">
                    {row.category} • {row.email}
                  </div>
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
