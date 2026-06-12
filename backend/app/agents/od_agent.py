from datetime import date, timedelta

from ..graph.state import WorkflowState
from ..models.schemas import ODRequest
from ..services import od_service


async def run(state: WorkflowState) -> WorkflowState:
    if not state.get("valid"):
        return state
    start = date.today() + timedelta(days=1)
    req = ODRequest(
        employee_id=state["employee_id"],
        start_date=start,
        end_date=start,
        location="Client site",
        reason=state["message"],
    )
    result = await od_service.create_od_request(req)
    state["request"] = result.get("request")
    state.setdefault("trace", []).append({"agent": "od", "ok": result.get("ok")})
    return state
