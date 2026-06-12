from ..db.mongo import employees


async def get_employee(emp_id: str) -> dict | None:
    return await employees().find_one({"id": emp_id}, {"_id": 0})


async def get_leave_balance(emp_id: str) -> float:
    emp = await get_employee(emp_id)
    return float(emp["leave_balance"]) if emp else 0.0


async def get_od_balance(emp_id: str) -> float:
    emp = await get_employee(emp_id)
    return float(emp["od_balance"]) if emp else 0.0


async def adjust_leave_balance(emp_id: str, delta: float) -> None:
    await employees().update_one({"id": emp_id}, {"$inc": {"leave_balance": delta}})
