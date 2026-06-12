from datetime import datetime
from uuid import uuid4

from ..db.mongo import requests_col
from ..models.schemas import ODRequest
from . import employee_service


async def create_od_request(req: ODRequest) -> dict:
    emp = await employee_service.get_employee(req.employee_id)
    doc = {
        "id": f"OD-{uuid4().hex[:6].upper()}",
        "type": "od",
        "employee_id": req.employee_id,
        "manager_id": (emp or {}).get("manager_id"),
        "payload": req.model_dump(mode="json"),
        "status": "pending",
        "created_at": datetime.utcnow(),
    }
    await requests_col().insert_one(doc)
    doc.pop("_id", None)
    return {"ok": True, "request": doc}
