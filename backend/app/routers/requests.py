from fastapi import APIRouter, HTTPException

from ..models.schemas import ApprovalAction
from ..services import approval_service

router = APIRouter(tags=["requests"])


@router.post("/approve-request")
async def approve(action: ApprovalAction):
    return await approval_service.approve(action)


@router.post("/reject-request")
async def reject(action: ApprovalAction):
    return await approval_service.reject(action)


@router.get("/request-status/{request_id}")
async def status(request_id: str):
    s = await approval_service.get_status(request_id)
    if not s:
        raise HTTPException(404, "Request not found")
    return s
