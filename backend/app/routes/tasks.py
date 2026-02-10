from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from sqlmodel import Session, select
from ..db.session import get_db
from ..models.task import Task, TaskCreate, TaskUpdate, TaskResponse, TaskCompletionUpdate
from ..auth.jwt import get_current_user
from datetime import datetime


router = APIRouter()


@router.get("/{user_id}/tasks", response_model=List[TaskResponse])
async def get_tasks(
    user_id: str,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only access your own tasks."
        )
    
    statement = select(Task).where(Task.user_id == user_id)
    tasks = db.exec(statement).all()
    return tasks


@router.post("/{user_id}/tasks", response_model=TaskResponse)
async def create_task(
    user_id: str,
    task: TaskCreate,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only create tasks for yourself."
        )
    
    db_task = Task.model_validate(task)
    db_task.user_id = user_id
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


@router.get("/{user_id}/tasks/{id}", response_model=TaskResponse)
async def get_task(
    user_id: str,
    id: int,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only access your own tasks."
        )
    
    statement = select(Task).where(Task.id == id, Task.user_id == user_id)
    db_task = db.exec(statement).first()
    
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    return db_task


@router.put("/{user_id}/tasks/{id}", response_model=TaskResponse)
async def update_task(
    user_id: str,
    id: int,
    task_update: TaskUpdate,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only update your own tasks."
        )
    
    statement = select(Task).where(Task.id == id, Task.user_id == user_id)
    db_task = db.exec(statement).first()
    
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Update task fields
    for field, value in task_update.model_dump(exclude_unset=True).items():
        setattr(db_task, field, value)
    
    db_task.updated_at = datetime.utcnow()
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


@router.patch("/{user_id}/tasks/{id}/complete", response_model=TaskResponse)
async def update_task_completion(
    user_id: str,
    id: int,
    task_update: TaskCompletionUpdate,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only update your own tasks."
        )

    statement = select(Task).where(Task.id == id, Task.user_id == user_id)
    db_task = db.exec(statement).first()

    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")

    # Update completion status
    db_task.completed = task_update.completed
    db_task.updated_at = datetime.utcnow()
    db.add(db_task)
    db.commit()
    db.refresh(db_task)

    return db_task


@router.delete("/{user_id}/tasks/{id}")
async def delete_task(
    user_id: str,
    id: int,
    current_user: str = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied. You can only delete your own tasks."
        )
    
    statement = select(Task).where(Task.id == id, Task.user_id == user_id)
    db_task = db.exec(statement).first()
    
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    db.delete(db_task)
    db.commit()
    return {"message": "Task deleted successfully"}