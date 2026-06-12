from datetime import date, timedelta

from ..graph.state import WorkflowState
from ..models.schemas import LeaveRequest
from ..services import leave_service


async def run(state: WorkflowState) -> WorkflowState:
    if not state.get("valid"):
        return state
    # Stub: extract dates with an LLM in production. Default: 1 day from tomorrow.
    start = date.today() + timedelta(days=1)
    req = LeaveRequest(
        employee_id=state["employee_id"],
        leave_type="casual",
        start_date=start,
        end_date=start,
        reason=state["message"],
    )
    result = await leave_service.create_leave_request(req)
    state["request"] = result.get("request")
    state.setdefault("trace", []).append({"agent": "leave", "ok": result.get("ok")})
    return state
