# Agentic HR — Backend

FastAPI + MongoDB + LangGraph boilerplate for the agentic HR system.
The frontend (in `../`) is a marketing/demo shell; this service runs the real
agent orchestration and exposes APIs the UI talks to.

## Stack
- **FastAPI** — async HTTP API
- **Motor** — async MongoDB driver
- **LangGraph + LangChain** — agent orchestration
- **OpenAI / Azure OpenAI** — LLM provider
- **Pydantic v2** — typed models

## Quick start

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # fill in MONGO_URI and OPENAI_API_KEY
uvicorn app.main:app --reload --port 8000
```

Open http://localhost:8000/docs for the interactive API.

## Layout

```
backend/
  app/
    main.py                # FastAPI app + router wiring
    config.py              # env settings
    db/
      mongo.py             # async Mongo client + collection helpers
    models/                # Pydantic schemas
    routers/               # HTTP endpoints (employee, leave, od, chat)
    services/              # business logic (employee, leave, approval)
    agents/                # individual agent nodes
      intent_agent.py
      context_agent.py
      validation_agent.py
      leave_agent.py
      od_agent.py
      approval_agent.py
      notification_agent.py
    graph/
      orchestrator.py      # LangGraph state graph wiring
      state.py             # shared workflow state
    tools/                 # tools exposed to agents
  requirements.txt
  .env.example
```

## Endpoints

| Method | Path                       | Purpose                              |
|--------|----------------------------|--------------------------------------|
| GET    | `/health`                  | Liveness check                       |
| GET    | `/employee/{id}`           | Fetch employee                       |
| GET    | `/leave-balance/{id}`      | Current leave balance                |
| GET    | `/od-balance/{id}`         | Current OD balance                   |
| POST   | `/apply-leave`             | Create leave request                 |
| POST   | `/apply-od`                | Create OD request                    |
| POST   | `/approve-request`         | Approve request                      |
| POST   | `/reject-request`          | Reject request                       |
| GET    | `/request-status/{id}`     | Lookup status                        |
| POST   | `/chat`                    | Natural language → agent workflow    |

## Notes
This is intentionally a thin, easy-to-maintain skeleton — each agent is one
small file. Add new agents by dropping a node into `agents/` and wiring it in
`graph/orchestrator.py`.
