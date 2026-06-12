from ..graph.state import WorkflowState


async def run(state: WorkflowState) -> WorkflowState:
    emp = state.get("employee")
    if not emp:
        state["valid"] = False
        state["validation_error"] = "employee_not_found"
    elif state.get("intent") == "apply_leave" and emp.get("leave_balance", 0) <= 0:
        state["valid"] = False
        state["validation_error"] = "no_leave_balance"
    else:
        state["valid"] = True
        state["validation_error"] = None
    state.setdefault("trace", []).append({"agent": "validation", "valid": state["valid"]})
    return state
