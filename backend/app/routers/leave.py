from fastapi import APIRouter

from ..models.schemas import LeaveRequest
from ..services import leave_service

router = APIRouter(tags=["leave"])


@router.post("/apply-leave")
async def apply_leave(req: LeaveRequest):
    return await leave_service.create_leave_request(req)
