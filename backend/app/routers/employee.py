from fastapi import APIRouter, HTTPException

from ..services import employee_service

router = APIRouter(tags=["employee"])


@router.get("/employee/{emp_id}")
async def get_employee(emp_id: str):
    emp = await employee_service.get_employee(emp_id)
    if not emp:
        raise HTTPException(404, "Employee not found")
    return emp


@router.get("/leave-balance/{emp_id}")
async def leave_balance(emp_id: str):
    return {"employee_id": emp_id, "leave_balance": await employee_service.get_leave_balance(emp_id)}


@router.get("/od-balance/{emp_id}")
async def od_balance(emp_id: str):
    return {"employee_id": emp_id, "od_balance": await employee_service.get_od_balance(emp_id)}
