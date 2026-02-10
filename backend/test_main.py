import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.db.session import engine, get_db
from app.models.task import Task
from sqlmodel import Session, SQLModel, create_engine
from app.auth.jwt import create_access_token
from unittest.mock import DependencyOverride


# Create a test database
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

test_engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
)

def override_get_db():
    with Session(test_engine) as session:
        yield session


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture(scope="module")
def test_user_token():
    # Create a test token for user with ID "test_user_123"
    token_data = {"sub": "test_user_123", "userId": "test_user_123"}
    token = create_access_token(token_data)
    return token


def test_health_check(client):
    """Test the health check endpoint"""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_create_task(client, test_user_token):
    """Test creating a task"""
    headers = {"Authorization": f"Bearer {test_user_token}"}
    task_data = {
        "title": "Test Task",
        "description": "This is a test task"
    }
    
    response = client.post("/api/test_user_123/tasks", json=task_data, headers=headers)
    assert response.status_code == 200
    
    data = response.json()
    assert data["title"] == "Test Task"
    assert data["description"] == "This is a test task"
    assert data["user_id"] == "test_user_123"
    assert data["completed"] is False


def test_get_tasks(client, test_user_token):
    """Test retrieving tasks for a user"""
    headers = {"Authorization": f"Bearer {test_user_token}"}
    
    # First create a task
    task_data = {
        "title": "Another Test Task",
        "description": "This is another test task"
    }
    client.post("/api/test_user_123/tasks", json=task_data, headers=headers)
    
    # Then get tasks
    response = client.get("/api/test_user_123/tasks", headers=headers)
    assert response.status_code == 200
    
    data = response.json()
    assert len(data) >= 1
    assert any(task["title"] == "Another Test Task" for task in data)


def test_get_single_task(client, test_user_token):
    """Test retrieving a single task"""
    headers = {"Authorization": f"Bearer {test_user_token}"}
    
    # First create a task
    task_data = {
        "title": "Single Task Test",
        "description": "Testing single task retrieval"
    }
    create_response = client.post("/api/test_user_123/tasks", json=task_data, headers=headers)
    assert create_response.status_code == 200
    
    task_id = create_response.json()["id"]
    
    # Then get the specific task
    response = client.get(f"/api/test_user_123/tasks/{task_id}", headers=headers)
    assert response.status_code == 200
    
    data = response.json()
    assert data["title"] == "Single Task Test"


def test_update_task(client, test_user_token):
    """Test updating a task"""
    headers = {"Authorization": f"Bearer {test_user_token}"}
    
    # First create a task
    task_data = {
        "title": "Original Title",
        "description": "Original description"
    }
    create_response = client.post("/api/test_user_123/tasks", json=task_data, headers=headers)
    assert create_response.status_code == 200
    
    task_id = create_response.json()["id"]
    
    # Then update the task
    update_data = {
        "title": "Updated Title",
        "description": "Updated description",
        "completed": True
    }
    response = client.put(f"/api/test_user_123/tasks/{task_id}", json=update_data, headers=headers)
    assert response.status_code == 200
    
    data = response.json()
    assert data["title"] == "Updated Title"
    assert data["completed"] is True


def test_toggle_task_completion(client, test_user_token):
    """Test toggling task completion status"""
    headers = {"Authorization": f"Bearer {test_user_token}"}
    
    # First create a task
    task_data = {
        "title": "Completion Toggle Test",
        "description": "Testing completion toggle"
    }
    create_response = client.post("/api/test_user_123/tasks", json=task_data, headers=headers)
    assert create_response.status_code == 200
    
    task_id = create_response.json()["id"]
    
    # Update completion status to True
    update_data = {"completed": True}
    response = client.patch(f"/api/test_user_123/tasks/{task_id}/complete", json=update_data, headers=headers)
    assert response.status_code == 200
    
    data = response.json()
    assert data["completed"] is True


def test_delete_task(client, test_user_token):
    """Test deleting a task"""
    headers = {"Authorization": f"Bearer {test_user_token}"}
    
    # First create a task
    task_data = {
        "title": "Deletion Test",
        "description": "Testing deletion"
    }
    create_response = client.post("/api/test_user_123/tasks", json=task_data, headers=headers)
    assert create_response.status_code == 200
    
    task_id = create_response.json()["id"]
    
    # Then delete the task
    response = client.delete(f"/api/test_user_123/tasks/{task_id}", headers=headers)
    assert response.status_code == 200
    
    # Verify the task is gone by trying to get it
    get_response = client.get(f"/api/test_user_123/tasks/{task_id}", headers=headers)
    assert get_response.status_code == 404


def test_cross_user_access_prevention(client, test_user_token):
    """Test that users can't access other users' tasks"""
    headers = {"Authorization": f"Bearer {test_user_token}"}
    
    # Create a task for the test user
    task_data = {
        "title": "Protected Task",
        "description": "This should be protected"
    }
    create_response = client.post("/api/test_user_123/tasks", json=task_data, headers=headers)
    assert create_response.status_code == 200
    
    task_id = create_response.json()["id"]
    
    # Try to access the task using a different user ID in the URL
    response = client.get(f"/api/different_user/tasks/{task_id}", headers=headers)
    assert response.status_code == 403  # Forbidden