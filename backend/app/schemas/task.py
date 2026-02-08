from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class TaskRequest(BaseModel):
    title: str
    description: Optional[str] = None
    completed: Optional[bool] = False

class TaskResponse(BaseModel):
    id: str
    userId: str
    title: str
    description: Optional[str] = None
    completed: bool
    createdAt: datetime
    updatedAt: datetime

    class Config:
        from_attributes = True