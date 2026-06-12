from typing import Any, Literal, TypedDict


class WorkflowState(TypedDict, total=False):
    """Shared state passed between agent nodes."""

    employee_id: str
    message: str

    # Intent
    intent: Literal["apply_leave", "apply_od", "check_status", "unknown"]
    intent_payload: dict[str, Any]

    # Context
    employee: dict[str, Any] | None

    # Validation
    valid: bool
    validation_error: str | None

    # Action result
    request: dict[str, Any] | None

    # Final reply
    reply: str
    trace: list[dict[str, Any]]
