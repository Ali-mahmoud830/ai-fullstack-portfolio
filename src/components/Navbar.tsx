"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, Cpu, Layers, ShieldCheck, Terminal, Workflow } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: Layers },
  { href: "/demos/vibe-rescue", label: "RescueOps (AI Fix)", icon: ShieldCheck },
  { href: "/demos/n8n-automation", label: "FlowPulse (n8n)", icon: Workflow },
  { href: "/demos/telegram-scraper", label: "TelePulse (Bots)", icon: Bot },
  { href: "/demos/ai-rag-saas", label: "DocuMind (RAG SaaS)", icon: Cpu },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-white">Ali Mahmoud</div>
            <div className="text-[11px] font-medium text-emerald-400">
              AI Web Apps &amp; Automation Studio
            </div>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/70 border border-transparent"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
