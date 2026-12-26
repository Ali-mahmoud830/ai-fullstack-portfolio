import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Ali Mahmoud — AI Web Apps, Vibe-Code Rescue & Automation Studio",
  description:
    "Full-Stack Next.js, Python & AI Automation developer fixing Lovable/Bolt/Cursor apps, building n8n pipelines, Telegram bots, and RAG SaaS platforms.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#070B14] text-slate-100 antialiased bg-grid-pattern">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">{children}</main>
      </body>
    </html>
  );
}
