from typing import List, Optional
from sqlmodel import Session, select
from ..models.task import Task, TaskUpdate
from fastapi import HTTPException, status


def get_user_tasks(user_id: str, db_session: Session) -> List[Task]:
    """
    Retrieve all tasks for a specific user.
    """
    statement = select(Task).where(Task.user_id == user_id)
    tasks = db_session.exec(statement).all()
    return tasks


def create_task(user_id: str, task_data: dict, db_session: Session) -> Task:
    """
    Create a new task for a user.
    """
    task = Task(
        user_id=user_id,
        title=task_data.get('title'),
        description=task_data.get('description'),
        is_completed=task_data.get('completed', False)
    )

    db_session.add(task)
    db_session.commit()
    db_session.refresh(task)

    return task


def update_task(task_id: str, user_id: str, task_data: TaskUpdate, db_session: Session) -> Optional[Task]:
    """
    Update an existing task if it belongs to the user.
    """
    statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    task = db_session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    # Update only the fields that were provided
    if task_data.title is not None:
        task.title = task_data.title
    if task_data.description is not None:
        task.description = task_data.description
    if task_data.is_completed is not None:
        task.is_completed = task_data.is_completed

    db_session.add(task)
    db_session.commit()
    db_session.refresh(task)

    return task


def delete_task(task_id: str, user_id: str, db_session: Session) -> bool:
    """
    Delete a task if it belongs to the user.
    """
    statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    task = db_session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    db_session.delete(task)
    db_session.commit()

    return True


def toggle_task_completion(task_id: str, user_id: str, db_session: Session) -> Optional[Task]:
    """
    Toggle the completion status of a task if it belongs to the user.
    """
    statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    task = db_session.exec(statement).first()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )

    task.is_completed = not task.is_completed
    db_session.add(task)
    db_session.commit()
    db_session.refresh(task)

    return task