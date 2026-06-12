from ..db.mongo import requests_col
from ..models.schemas import ApprovalAction
from . import employee_service


async def approve(action: ApprovalAction) -> dict:
    req = await requests_col().find_one({"id": action.request_id})
    if not req:
        return {"ok": False, "error": "not_found"}

    await requests_col().update_one(
        {"id": action.request_id},
        {"$set": {"status": "approved", "approver_id": action.approver_id, "note": action.note}},
    )

    if req["type"] == "leave":
        days = (
            req["payload"].get("days")
            or _days_between(req["payload"]["start_date"], req["payload"]["end_date"])
        )
        await employee_service.adjust_leave_balance(req["employee_id"], -days)

    return {"ok": True, "status": "approved"}


async def reject(action: ApprovalAction) -> dict:
    res = await requests_col().update_one(
        {"id": action.request_id},
        {"$set": {"status": "rejected", "approver_id": action.approver_id, "note": action.note}},
    )
    return {"ok": res.matched_count > 0, "status": "rejected"}


async def get_status(request_id: str) -> dict | None:
    return await requests_col().find_one({"id": request_id}, {"_id": 0})


def _days_between(start: str, end: str) -> int:
    from datetime import date
    s = date.fromisoformat(start)
    e = date.fromisoformat(end)
    return (e - s).days + 1
