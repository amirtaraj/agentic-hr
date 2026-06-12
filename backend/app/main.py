from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .db.mongo import close_mongo, init_mongo
from .routers import chat, employee, leave, od, requests as req_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_mongo()
    yield
    await close_mongo()


app = FastAPI(
    title="Agentic HR API",
    description="Multi-agent leave & OD orchestration backend.",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(employee.router)
app.include_router(leave.router)
app.include_router(od.router)
app.include_router(req_router.router)
app.include_router(chat.router)
