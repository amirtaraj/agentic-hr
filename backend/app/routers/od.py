from fastapi import APIRouter

from ..models.schemas import ODRequest
from ..services import od_service

router = APIRouter(tags=["od"])


@router.post("/apply-od")
async def apply_od(req: ODRequest):
    return await od_service.create_od_request(req)
