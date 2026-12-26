# Ali Mahmoud — AI Web Apps, Vibe-Code Rescue & Automation Studio

![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-FastAPI%20%2F%20Django-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-RLS%20%26%20Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-AI%20Workflows-EA4B71?style=for-the-badge)

Production-grade engineering portfolio and interactive demo suite by **Ali Mahmoud** — showcasing real-world solutions for **AI prototype rescue (Lovable / Bolt.new / Cursor / v0)**, **n8n + OpenAI workflow automation**, **Telegram Bots & Playwright scrapers**, and **Next.js + RAG AI SaaS platforms**.

---

## Interactive Engineering Demos

### 1. Portfolio Overview (`/` )
![Portfolio Overview](docs/screenshots/00_portfolio_home_1280x769.png)

### 2. RescueOps — Vibe-Code Security & Production Audit (`/demos/vibe-rescue`)
Audits and hardens AI-generated prototypes: Supabase Row-Level Security (RLS) enforcement, server-side secret isolation, Stripe HMAC webhook verification, and zero-error TypeScript builds.

![RescueOps Vibe-Code Rescue](docs/screenshots/01_demo_vibe_rescue_1280x769.png)

### 3. FlowPulse — n8n & OpenAI Lead Qualification Router (`/demos/n8n-automation`)
Multi-step webhook automation replacing costly no-code plans with structured GPT-4o / Gemini JSON scoring, CRM syncing, and instant Telegram notifications.

![FlowPulse n8n Automation](docs/screenshots/02_demo_n8n_automation_1280x769.png)

### 4. TelePulse — Telegram Bot & Playwright Scraper Suite (`/demos/telegram-scraper`)
Split-screen bot command simulator paired with headless Chromium extraction feeds supporting structured CSV/JSON export.

![TelePulse Telegram Bot and Scraper](docs/screenshots/03_demo_telegram_scraper_1280x769.png)

### 5. DocuMind — AI SaaS & Cited RAG Workspace (`/demos/ai-rag-saas`)
Private knowledge-base chatbot interface with document citations, latency monitoring, and Stripe subscription gating.

![DocuMind AI RAG SaaS](docs/screenshots/04_demo_ai_rag_saas_1280x769.png)

---

## Reusable Engineering Templates (`templates/`)

| File | Purpose |
| :--- | :--- |
| [`templates/supabase_rls_security_audit.sql`](templates/supabase_rls_security_audit.sql) | Detects exposed public tables (`rowsecurity = false`) and enforces `auth.uid()` policies |
| [`templates/n8n_ai_lead_router_workflow.json`](templates/n8n_ai_lead_router_workflow.json) | Importable 4-node n8n workflow (Webhook -> OpenAI Scorer -> IF Filter -> Telegram Alert) |
| [`templates/telegram_ai_bot_starter.py`](templates/telegram_ai_bot_starter.py) | Async `python-telegram-bot` v20+ template with inline keyboards & callback handlers |
| [`templates/playwright_async_scraper.py`](templates/playwright_async_scraper.py) | Headless Playwright JS scraper with clean JSON & CSV exporters |

---

## Run Locally or Deploy to Vercel

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, or import this repository directly into **Vercel** for instant zero-config deployment.
