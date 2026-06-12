from fastapi import APIRouter

from ..graph.orchestrator import run_workflow
from ..models.schemas import ChatMessage

router = APIRouter(tags=["chat"])


@router.post("/chat")
async def chat(msg: ChatMessage):
    """Entry point for the agentic workflow.

    The message is dispatched through the LangGraph state graph;
    every agent updates shared state until the Notification Agent
    produces a final user-facing reply.
    """
    result = await run_workflow(employee_id=msg.employee_id, message=msg.message)
    return result
