from ..graph.state import WorkflowState
from ..services import employee_service


async def run(state: WorkflowState) -> WorkflowState:
    emp = await employee_service.get_employee(state["employee_id"])
    state["employee"] = emp
    state.setdefault("trace", []).append({"agent": "context", "found": bool(emp)})
    return state
