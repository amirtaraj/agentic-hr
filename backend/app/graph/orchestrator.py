"""LangGraph orchestrator for the agentic HR workflow."""
from langgraph.graph import END, StateGraph

from ..agents import (
    approval_agent,
    context_agent,
    intent_agent,
    leave_agent,
    notification_agent,
    od_agent,
    validation_agent,
)
from .state import WorkflowState


def _route_by_intent(state: WorkflowState) -> str:
    intent = state.get("intent")
    if intent == "apply_leave":
        return "leave"
    if intent == "apply_od":
        return "od"
    return "notify"


def build_graph():
    g = StateGraph(WorkflowState)
    g.add_node("intent", intent_agent.run)
    g.add_node("context", context_agent.run)
    g.add_node("validation", validation_agent.run)
    g.add_node("leave", leave_agent.run)
    g.add_node("od", od_agent.run)
    g.add_node("approval", approval_agent.run)
    g.add_node("notify", notification_agent.run)

    g.set_entry_point("intent")
    g.add_edge("intent", "context")
    g.add_edge("context", "validation")
    g.add_conditional_edges(
        "validation",
        _route_by_intent,
        {"leave": "leave", "od": "od", "notify": "notify"},
    )
    g.add_edge("leave", "approval")
    g.add_edge("od", "approval")
    g.add_edge("approval", "notify")
    g.add_edge("notify", END)
    return g.compile()


_graph = None


def get_graph():
    global _graph
    if _graph is None:
        _graph = build_graph()
    return _graph


async def run_workflow(employee_id: str, message: str) -> dict:
    state: WorkflowState = {"employee_id": employee_id, "message": message, "trace": []}
    final = await get_graph().ainvoke(state)
    return {
        "reply": final.get("reply"),
        "intent": final.get("intent"),
        "request": final.get("request"),
        "trace": final.get("trace", []),
    }
