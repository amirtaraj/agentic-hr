# Agentic HR System

A modern HR management system with an **agentic AI** core. The AI interprets employee requests in natural language, runs them through a pipeline of specialized agents (intent, context, validation, leave/OD, approval, notification), and completes the workflow automatically.

---

## What You Get

| Part | Tech | What It Does |
|------|------|--------------|
| **Frontend** | React + TanStack Start + Tailwind CSS | Dark, modern UI that previews the agent pipeline and lets users chat with the system |
| **Backend** | FastAPI + MongoDB + LangGraph | AI agent orchestration, employee data, leave/OD requests, approvals |

---

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ (for frontend)
- [Python](https://python.org/) 3.11+ (for backend)
- [MongoDB](https://mongodb.com/) running locally, or a MongoDB Atlas cluster
- An [OpenAI API key](https://platform.openai.com/api-keys) (or Azure OpenAI credentials)

---

## Step 1 — Clone & Enter the Project

```bash
git clone <your-repo-url>
cd <project-folder>
```

---

## Step 2 — Start the Backend

### 2.1 Create a virtual environment

```bash
cd backend
python -m venv .venv
```

Activate it:
- **macOS / Linux:** `source .venv/bin/activate`
- **Windows:** `.venv\Scripts\activate`

### 2.2 Install Python dependencies

```bash
pip install -r requirements.txt
```

### 2.3 Configure environment variables

```bash
cp .env.example .env
```

Open `.env` in any text editor and fill in your real values:

```env
MONGO_URI=mongodb://localhost:27017
MONGO_DB=agentic_hr

OPENAI_API_KEY=sk-your-real-key-here
OPENAI_MODEL=gpt-4o-mini

CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

> **Tip:** If you don't have a local MongoDB, use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster. Replace `MONGO_URI` with your Atlas connection string.

### 2.4 Run the backend server

```bash
uvicorn app.main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
```

Open http://localhost:8000/docs to explore the API interactively.

**Keep this terminal running.**

---

## Step 3 — Start the Frontend

Open a **new terminal** (keep the backend running).

### 3.1 Install Node dependencies

```bash
cd ..            # go back to the project root
bun install      # or: npm install
```

> **Note:** `bun` is the preferred package manager for this project, but `npm` works fine too.

### 3.2 Run the dev server

```bash
bun run dev      # or: npm run dev
```

You should see:
```
VITE v7.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

Open http://localhost:5173/ in your browser.

---

## Step 4 — Test the Flow

1. Open the frontend at http://localhost:5173/
2. Scroll to the **Chat Preview** section — it simulates how the AI agents talk to each other
3. Try the API directly at http://localhost:8000/docs:
   - `POST /chat` — send a message like *"I need leave from Monday to Wednesday"* and watch the agent pipeline process it
   - `POST /apply-leave` or `POST /apply-od` — create real requests
   - `GET /employee/{id}` — fetch employee data

---

## Project Layout

### Frontend (`src/`)

```
src/
  components/
    AgentPipeline.tsx      # Visual animated agent workflow
    ChatPreview.tsx          # Simulated multi-agent conversation
    Hero.tsx                 # Landing hero section
    StackStrip.tsx           # Tech stack showcase
    SiteNav.tsx / SiteFooter.tsx
    FeatureGrid.tsx
  routes/
    index.tsx                # Home page (landing)
  styles.css                 # Dark theme tokens, animations
```

### Backend (`backend/app/`)

```
app/
  main.py                    # FastAPI app entry point
  config.py                  # Settings from .env
  db/
    mongo.py                 # Async MongoDB connection
  models/
    schemas.py               # Employee, LeaveRequest, ODRequest
  routers/
    chat.py                  # Natural language agent endpoint
    employee.py
    leave.py / od.py
    requests.py
  services/
    leave_service.py
    od_service.py
    approval_service.py
    employee_service.py
  agents/
    intent_agent.py          # Understands what the user wants
    context_agent.py         # Gathers employee context
    validation_agent.py      # Validates rules & balance
    leave_agent.py           # Handles leave logic
    od_agent.py              # Handles OD (out-of-duty) logic
    approval_agent.py
    notification_agent.py
  graph/
    orchestrator.py          # LangGraph state graph wiring
    state.py                 # Shared workflow state
```

---

## API Endpoints

| Method | Path                     | Description                         |
|--------|--------------------------|-------------------------------------|
| GET    | `/health`                | Health check                        |
| GET    | `/employee/{id}`         | Get employee by ID                  |
| GET    | `/leave-balance/{id}`    | Check leave balance                 |
| GET    | `/od-balance/{id}`       | Check OD balance                    |
| POST   | `/apply-leave`           | Submit a leave request              |
| POST   | `/apply-od`              | Submit an OD request                |
| POST   | `/approve-request`       | Approve a pending request           |
| POST   | `/reject-request`        | Reject a pending request            |
| GET    | `/request-status/{id}`   | Check request status                |
| POST   | `/chat`                  | Talk to the AI agent pipeline       |

---

## How the AI Works

When a user sends a message to `/chat`, it flows through this pipeline:

```
User Message
     │
     ▼
┌─────────────┐
│   Intent    │  → "The user wants leave"
│   Agent     │
└──────┬──────┘
       ▼
┌─────────────┐
│  Context    │  → "User has 12 days leave left"
│   Agent     │
└──────┬──────┘
       ▼
┌─────────────┐
│ Validation  │  → "Dates are valid, balance OK"
│   Agent     │
└──────┬──────┘
       ▼
┌─────────────┐     ┌─────────────┐
│   Leave /   │  →  │  Approval   │  →  "Request created & approved"
│    OD Agent │     │   Agent     │
└─────────────┘     └──────┬──────┘
                           ▼
                    ┌─────────────┐
                    │ Notification│  → "Email sent to manager"
                    │   Agent     │
                    └─────────────┘
```

Each agent is a small Python file in `backend/app/agents/`. You can add new agents by creating a file and wiring it into `backend/app/graph/orchestrator.py`.

---

## Common Issues

| Problem | Fix |
|---------|-----|
| `ModuleNotFoundError` on backend | Make sure your virtual environment is activated (`source .venv/bin/activate`) |
| MongoDB connection refused | Start MongoDB locally, or update `MONGO_URI` in `.env` to your Atlas cluster |
| `OPENAI_API_KEY` errors | Add a valid key to `.env` |
| Frontend shows blank page | Check the browser console; make sure the backend is running on port 8000 |
| CORS errors in browser | Ensure `CORS_ORIGINS` in `.env` includes `http://localhost:5173` |

---

## Next Steps

- **Add real auth:** Wire in JWT or OAuth to protect employee data
- **Seed demo data:** Run a script to insert sample employees into MongoDB
- **Build dashboards:** Add route files for `/dashboard`, `/requests`, `/employees`
- **Connect a real email service:** Replace the notification stub with SendGrid / AWS SES
- **Deploy:** Frontend to Vercel/Netlify, Backend to Railway/Render/Fly.io, MongoDB to Atlas

---

## Tech Stack

| Layer | Tools |
|-------|-------|
| Frontend | React 19, TanStack Start, Tailwind CSS v4, Framer Motion |
| Backend | FastAPI, Uvicorn, Pydantic v2 |
| Database | MongoDB (Motor async driver) |
| AI / Agents | LangGraph, LangChain, OpenAI GPT-4o-mini |
