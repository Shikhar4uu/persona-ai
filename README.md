# 🎭 Persona AI — Chat with Hitesh Choudhary & Piyush Garg

An AI-powered chatbot that simulates conversations with two well-known Indian tech educators — **Hitesh Choudhary** and **Piyush Garg** — replicating their unique communication styles, teaching approaches, and personalities using an LLM.

🔗 **Live Demo:** https://persona-ai-ten-tau.vercel.app
💻 **GitHub:** https://github.com/Shikhar4uu/persona-ai

---

## ✨ Features

- 🧑‍🏫 **Two distinct personas** — Hitesh (chai-driven, Hinglish, fundamentals-first) & Piyush (direct, project-first, "let's ship it")
- 🔄 **One-click persona switching** — instantly change who you're talking to
- ⚡ **Live token streaming** — replies appear word-by-word in real time (SSE)
- 💬 **Markdown + code rendering** — clean formatting for code snippets and explanations
- 🎨 **Persona-themed UI** — accent colors change per persona (amber for Hitesh, purple for Piyush)

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React + TypeScript (Vite), react-markdown |
| Backend | Node.js + Express + TypeScript |
| LLM | NVIDIA NIM — `meta/llama-3.3-70b-instruct` |
| Streaming | Server-Sent Events (SSE) |
| Deployment | Frontend → Vercel, Backend → Render |

---

## 🏗️ Architecture

Browser (React UI)  ──POST /api/chat──►  Express backend  ──►  NVIDIA LLM
▲                                        │
└──────────── streams tokens (SSE) ──────┘


The backend injects a **persona-specific system prompt**, forwards the conversation to the LLM, and streams tokens back to the UI, which paints them live.

---

## 🚀 Run Locally

### Prerequisites
- Node.js 18+
- An NVIDIA API key (free) from [build.nvidia.com](https://build.nvidia.com)

### 1. Backend

cd server
npm install
create server/.env:
NVIDIA_API_KEY=nvapi-your_key_here
PORT=8080
npm run dev
→ Server on :8080

### 2. Frontend (new terminal)
​
cd client
npm install
create client/.env:
VITE_API_URL=http://localhost:8080
npm run dev
→ http://localhost:5173

Open http://localhost:5173 and start chatting.

---

## 🔐 Environment Variables

| File | Variable | Purpose |
|---|---|---|
| `server/.env` | `NVIDIA_API_KEY` | Your NVIDIA LLM API key |
| `server/.env` | `PORT` | Backend port (default 8080) |
| `client/.env` | `VITE_API_URL` | Backend URL (localhost in dev, Render URL in prod) |

> ⚠️ `.env` files are gitignored — never commit your API keys.

---

## 📁 Project Structure

​
Persona-ai/
├── server/
│   └── src/
│       ├── index.ts        # Express app + CORS + routes
│       ├── routes/chat.ts  # POST /api/chat (SSE streaming)
│       ├── personas.ts     # System prompts for each persona
│       ├── context.ts      # Builds message context
│       └── llm.ts          # LLM client + streamChat()
└── client/
└── src/
├── App.tsx         # Chat UI + persona switcher
├── api.ts          # SSE stream reader
├── personas.ts     # UI display info per persona
└── App.css         # Styling

---

## 📖 Documentation

See [DOCUMENTATION.md](./DOCUMENTATION.md) for details on data collection, prompt engineering, context management, and sample conversations.

---

## 👤 Author

Built by **Shikhar** for the Persona AI / GenAI with JS 2026 assignment.