# Skill: create_fastapi_route
**Purpose**: Creates a new FastAPI route with proper authentication and error handling

## Parameters
- `endpoint`: The API endpoint path (e.g., "/api/{user_id}/tasks")
- `method`: HTTP method (GET, POST, PUT, DELETE, PATCH)
- `handler_function`: Name of the handler function
- `request_model`: Pydantic model for request body (optional)
- `response_model`: Pydantic model for response body (optional)

## Implementation
1. Creates a new route in the appropriate router file
2. Adds JWT authentication dependency
3. Implements proper error handling
4. Adds input validation using Pydantic models
5. Includes proper response formatting

## Example Usage
```python
create_fastapi_route(
    endpoint="/api/{user_id}/tasks",
    method="GET", 
    handler_function="get_user_tasks",
    response_model=List[TaskResponse]
)
```

## Validation
- Route follows REST conventions
- Authentication required
- Proper error responses implemented
- Input validation included