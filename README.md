# 🏷️ AI Price Hunter Agent

A Next.js application that uses **AI Agents** to search the web, scrape prices in parallel, and find the cheapest deals for tech gadgets. Orchestrated by **Inngest**.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Inngest](https://img.shields.io/badge/Inngest-Orchestration-purple)
![AI SDK](https://img.shields.io/badge/Vercel-AI_SDK-green)

## 🚀 How it Works

This project demonstrates a **"Fan-Out / Fan-In"** Multi-Agent architecture:

1.  **Manager Agent (Search):** Receives a product name (e.g., "iPhone 15 Pro") and uses **Serper (Google Search)** to find live product pages.
2.  **Worker Agents (Scrape):** Inngest spins up multiple parallel functions to visit these websites simultaneously.
3.  **AI Extraction:** Each agent uses **GPT-4o** to extract the price from the raw HTML.
4.  **Analyst Agent (Rank):** Collects all results, filters out out-of-stock items, and identifies the cheapest offer.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Orchestration:** [Inngest](https://inngest.com) (Workflows, Retries, Parallelism)
- **AI:** Vercel AI SDK + OpenAI (GPT-4o)
- **Tools:**
    - `cheerio` (HTML Parsing)
    - `serper.dev` (Google Search API)
- **Styling:** Tailwind CSS

## 📦 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/next-inngest-price-hunter.git
cd next-inngest-price-hunter
npm install




🎮 Usage
Open http://localhost:3000.
Click the "Price Hunter" card.
Type a product name (e.g., "MacBook Air M3").
Open the Inngest Dashboard at http://localhost:8288 to watch the agents work in real-time!
📂 Project Structure
code
Bash
├── app/
│   ├── api/inngest/       # The Inngest Route Handler
│   ├── inngest/
│   │   ├── functions/     # The "Brain" (Agents & Workflows)
│   │   └── client.ts      # Inngest Config
│   └── page.tsx           # Dashboard UI
├── lib/
│   └── tools/             # Helper tools (Serper Search, Scraper)
└── .env.local             # Secrets (Not committed)
📄 License
MIT