# API Specification

## Authentication

All API endpoints require JWT authentication in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Base URL
```
https://your-domain.com/api
```

## Common Response Format

Success responses:
```json
{
  "success": true,
  "data": { ... }
}
```

Error responses:
```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "code": "ERROR_CODE"
  }
}
```

## Endpoints

### GET /{user_id}/tasks
Retrieve all tasks for a specific user

#### Headers
- Authorization: Bearer <token>

#### Path Parameters
- user_id: The ID of the user whose tasks to retrieve

#### Query Parameters
- completed: Optional boolean to filter by completion status
- limit: Optional number to limit results
- offset: Optional number for pagination

#### Response
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": "user123",
      "title": "Sample task",
      "description": "Task description",
      "completed": false,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  ]
}
```

### POST /{user_id}/tasks
Create a new task for a specific user

#### Headers
- Authorization: Bearer <token>

#### Path Parameters
- user_id: The ID of the user creating the task

#### Request Body
```json
{
  "title": "New task title",
  "description": "Task description (optional)"
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": "user123",
    "title": "New task title",
    "description": "Task description",
    "completed": false,
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  }
}
```

### GET /{user_id}/tasks/{id}
Get a specific task

#### Headers
- Authorization: Bearer <token>

#### Path Parameters
- user_id: The ID of the user
- id: The ID of the task

#### Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": "user123",
    "title": "Sample task",
    "description": "Task description",
    "completed": false,
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  }
}
```

### PUT /{user_id}/tasks/{id}
Update a specific task

#### Headers
- Authorization: Bearer <token>

#### Path Parameters
- user_id: The ID of the user
- id: The ID of the task

#### Request Body
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "completed": true
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": "user123",
    "title": "Updated task title",
    "description": "Updated description",
    "completed": true,
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-02T00:00:00Z"
  }
}
```

### PATCH /{user_id}/tasks/{id}/complete
Toggle completion status of a task

#### Headers
- Authorization: Bearer <token>

#### Path Parameters
- user_id: The ID of the user
- id: The ID of the task

#### Request Body
```json
{
  "completed": true
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": "user123",
    "title": "Sample task",
    "description": "Task description",
    "completed": true,
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-02T00:00:00Z"
  }
}
```

### DELETE /{user_id}/tasks/{id}
Delete a specific task

#### Headers
- Authorization: Bearer <token>

#### Path Parameters
- user_id: The ID of the user
- id: The ID of the task

#### Response
```json
{
  "success": true,
  "data": {
    "message": "Task deleted successfully"
  }
}
```

## Error Responses

### 401 Unauthorized
```json
{
  "success": false,
  "error": {
    "message": "Authentication required",
    "code": "UNAUTHORIZED"
  }
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": {
    "message": "Access denied. You can only access your own tasks.",
    "code": "FORBIDDEN"
  }
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": {
    "message": "Task not found",
    "code": "NOT_FOUND"
  }
}
```

### 422 Validation Error
```json
{
  "success": false,
  "error": {
    "message": "Validation error",
    "details": [
      {
        "field": "title",
        "message": "Field required"
      }
    ],
    "code": "VALIDATION_ERROR"
  }
}
```