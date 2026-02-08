from fastapi import APIRouter, Depends, Body
from typing import List
from sqlmodel import Session
from ..dependencies.auth import get_current_user
from ..core.database import get_db_session
from ..services.task_service import (
    get_user_tasks, create_task, update_task, delete_task, toggle_task_completion
)
from ..schemas.task import TaskRequest, TaskResponse
from ..models.task import TaskUpdate
import uuid

router = APIRouter()

@router.get("/api/{user_id}/tasks", response_model=List[TaskResponse])
async def get_tasks(
    user_id: str,
    current_user: dict = Depends(get_current_user),
    db_session: Session = Depends(get_db_session)
):
    # Verify that the user_id in the token matches the requested user_id
    if current_user.get("userId") != user_id:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this user's tasks"
        )

    tasks = get_user_tasks(user_id, db_session)

    # Convert to response model format
    response_tasks = []
    for task in tasks:
        response_tasks.append(TaskResponse(
            id=task.id,
            userId=task.user_id,
            title=task.title,
            description=task.description,
            completed=task.is_completed,
            createdAt=task.created_at,
            updatedAt=task.updated_at
        ))

    return response_tasks


@router.post("/api/{user_id}/tasks", response_model=TaskResponse, status_code=201)
async def create_new_task(
    user_id: str,
    task_request: TaskRequest = Body(...),
    current_user: dict = Depends(get_current_user),
    db_session: Session = Depends(get_db_session)
):
    # Verify that the user_id in the token matches the requested user_id
    if current_user.get("userId") != user_id:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to create tasks for this user"
        )

    task_data = {
        "title": task_request.title,
        "description": task_request.description,
        "completed": task_request.completed
    }

    task = create_task(user_id, task_data, db_session)

    # Convert to response model format
    response_task = TaskResponse(
        id=task.id,
        userId=task.user_id,
        title=task.title,
        description=task.description,
        completed=task.is_completed,
        createdAt=task.created_at,
        updatedAt=task.updated_at
    )

    return response_task


@router.put("/api/{user_id}/tasks/{id}", response_model=TaskResponse)
async def update_existing_task(
    user_id: str,
    id: str,
    task_request: TaskRequest = Body(...),
    current_user: dict = Depends(get_current_user),
    db_session: Session = Depends(get_db_session)
):
    # Verify that the user_id in the token matches the requested user_id
    if current_user.get("userId") != user_id:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this user's task"
        )

    # Prepare the update data
    task_update = TaskUpdate(
        title=task_request.title,
        description=task_request.description,
        is_completed=task_request.completed
    )

    updated_task = update_task(id, user_id, task_update, db_session)

    # Convert to response model format
    response_task = TaskResponse(
        id=updated_task.id,
        userId=updated_task.user_id,
        title=updated_task.title,
        description=updated_task.description,
        completed=updated_task.is_completed,
        createdAt=updated_task.created_at,
        updatedAt=updated_task.updated_at
    )

    return response_task


@router.delete("/api/{user_id}/tasks/{id}", status_code=204)
async def delete_task_endpoint(
    user_id: str,
    id: str,
    current_user: dict = Depends(get_current_user),
    db_session: Session = Depends(get_db_session)
):
    # Verify that the user_id in the token matches the requested user_id
    if current_user.get("userId") != user_id:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this user's task"
        )

    delete_task(id, user_id, db_session)

    return {"status": "success"}


@router.patch("/api/{user_id}/tasks/{id}/complete", response_model=TaskResponse)
async def toggle_task_complete(
    user_id: str,
    id: str,
    current_user: dict = Depends(get_current_user),
    db_session: Session = Depends(get_db_session)
):
    # Verify that the user_id in the token matches the requested user_id
    if current_user.get("userId") != user_id:
        from fastapi import HTTPException, status
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this user's task"
        )

    toggled_task = toggle_task_completion(id, user_id, db_session)

    # Convert to response model format
    response_task = TaskResponse(
        id=toggled_task.id,
        userId=toggled_task.user_id,
        title=toggled_task.title,
        description=toggled_task.description,
        completed=toggled_task.is_completed,
        createdAt=toggled_task.created_at,
        updatedAt=toggled_task.updated_at
    )

    return response_task