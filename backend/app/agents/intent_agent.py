"""Intent agent — classifies the incoming message.

In production, swap this rule-based stub for an LLM call (e.g. a small
LangChain chain with a structured-output parser).
"""
from ..graph.state import WorkflowState


async def run(state: WorkflowState) -> WorkflowState:
    msg = state["message"].lower()
    if "leave" in msg or "off" in msg:
        intent = "apply_leave"
    elif "od" in msg or "on duty" in msg or "on-duty" in msg:
        intent = "apply_od"
    elif "status" in msg:
        intent = "check_status"
    else:
        intent = "unknown"

    state["intent"] = intent
    state["intent_payload"] = {"raw": state["message"]}
    state.setdefault("trace", []).append({"agent": "intent", "intent": intent})
    return state
