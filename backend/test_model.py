from sqlmodel import SQLModel, Field
from datetime import datetime
import uuid
from typing import Optional

print("Testing basic model creation...")

class TaskBase(SQLModel):
    title: str = Field()
    description: Optional[str] = Field(default=None)
    is_completed: bool = Field(default=False)

print("TaskBase created successfully!")

class Task(TaskBase, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    user_id: str = Field(index=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

print("Task model created successfully!")

# Try to instantiate the model
task = Task(title="Test Task", user_id="test_user")
print(f"Task instantiated: {task.title}")
print("Model test completed successfully!")