from datetime import datetime
from uuid import uuid4

from ..db.mongo import requests_col
from ..models.schemas import LeaveRequest
from . import employee_service


async def create_leave_request(req: LeaveRequest) -> dict:
    days = (req.end_date - req.start_date).days + 1
    balance = await employee_service.get_leave_balance(req.employee_id)
    if days > balance:
        return {"ok": False, "error": "insufficient_balance", "balance": balance, "requested": days}

    emp = await employee_service.get_employee(req.employee_id)
    doc = {
        "id": f"LV-{uuid4().hex[:6].upper()}",
        "type": "leave",
        "employee_id": req.employee_id,
        "manager_id": (emp or {}).get("manager_id"),
        "payload": req.model_dump(mode="json"),
        "status": "pending",
        "created_at": datetime.utcnow(),
    }
    await requests_col().insert_one(doc)
    doc.pop("_id", None)
    return {"ok": True, "request": doc}
