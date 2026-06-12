from datetime import date
from typing import Literal

from pydantic import BaseModel, Field

RequestType = Literal["leave", "od"]
RequestStatus = Literal["pending", "approved", "rejected"]


class Employee(BaseModel):
    id: str
    name: str
    email: str
    manager_id: str | None = None
    leave_balance: float = 0
    od_balance: float = 0


class LeaveRequest(BaseModel):
    employee_id: str
    leave_type: str = "casual"
    start_date: date
    end_date: date
    reason: str | None = None


class ODRequest(BaseModel):
    employee_id: str
    start_date: date
    end_date: date
    location: str
    reason: str | None = None


class ApprovalAction(BaseModel):
    request_id: str
    approver_id: str
    note: str | None = None


class HRRequest(BaseModel):
    id: str = Field(..., description="e.g. LV-2034 or OD-1102")
    type: RequestType
    employee_id: str
    manager_id: str | None = None
    payload: dict
    status: RequestStatus = "pending"


class ChatMessage(BaseModel):
    employee_id: str
    message: str
