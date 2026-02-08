# Data Model: Backend Todo Application

## Core Entities

### Task Entity
The Task entity represents a user's todo item and forms the core of the application.

**Fields**:
- `id` (String/UUID): Primary key, unique identifier for the task
- `user_id` (String): Foreign key linking to the user who owns the task (extracted from JWT)
- `title` (String): Required title of the task (min length validation)
- `description` (String, optional): Optional detailed description of the task
- `is_completed` (Boolean): Flag indicating completion status (default: false)
- `created_at` (DateTime): Auto-generated timestamp when task was created
- `updated_at` (DateTime): Auto-updated timestamp when task was last modified

**Constraints**:
- `user_id` must match the user_id from the authenticated JWT token
- `title` is required and should have minimum length validation
- `is_completed` defaults to false when creating a new task
- Both timestamps are automatically managed by the system

**Indexes**:
- Index on `user_id` for efficient querying of user's tasks
- Composite index on (`user_id`, `is_completed`) for common filtered queries

### User Representation
Users are represented by their identifier which is extracted from the JWT token. No persistent user table is needed since authentication is handled by Better Auth.

**Fields** (available from JWT):
- `user_id` (String): Unique identifier for the authenticated user
- `token_exp` (DateTime): Expiration timestamp for the JWT token
- Other JWT claims as needed

## Relationships

### Task-User Relationship
- One user (identified by JWT) can own many tasks
- Each task belongs to exactly one user
- Implemented via `user_id` foreign key in the Task entity
- Enforced through authorization checks in all API endpoints

## State Transitions

### Task Lifecycle States
Tasks can transition between the following states:
1. **Pending** (`is_completed = false`) - Default state when created
2. **Completed** (`is_completed = true`) - When marked as complete
3. **Active** (`is_completed = false`) - When unmarked from complete

### State Transition Operations
- **Create**: New task starts in Pending state (`is_completed = false`)
- **Complete**: Task transitions from Pending to Completed
- **Uncomplete**: Task transitions from Completed to Pending
- **Delete**: Task is removed from the system (soft delete optional)

## Data Validation Rules

### Task Creation Validation
- `title` must be present and non-empty (min length: 1 character)
- `title` maximum length should be reasonable (e.g., 255 characters)
- `description` if provided, should have reasonable max length (e.g., 1000 characters)
- `is_completed` defaults to false, regardless of input value on creation

### Task Update Validation
- `title` must remain present and non-empty
- `user_id` cannot be changed (immutable after creation)
- `created_at` cannot be modified (system-managed)

### Task Completion Toggle Validation
- Task must exist and belong to the authenticated user
- Only the `is_completed` field is modified
- All other fields remain unchanged

## Database Schema (SQLModel)

```python
from sqlmodel import SQLModel, Field
from datetime import datetime
import uuid

class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=1000)
    is_completed: bool = Field(default=False)

class Task(TaskBase, table=True):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    user_id: str = Field(index=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow, sa_column_kwargs={"onupdate": datetime.utcnow})
```

## API Data Transfer Objects

### TaskResponse Schema (for API responses)
- `id` (String): Task identifier
- `userId` (String): User identifier (to match frontend expectations)
- `title` (String): Task title
- `description` (String, optional): Task description
- `completed` (Boolean): Completion status
- `createdAt` (String/DateTime): Creation timestamp (ISO format)
- `updatedAt` (String/DateTime): Last update timestamp (ISO format)

### TaskRequest Schema (for API requests)
- `title` (String): Task title (required)
- `description` (String, optional): Task description
- `completed` (Boolean, optional): Completion status (default: false)

## Security Constraints

### Access Control
- A task can only be accessed by the user whose `user_id` matches the task's `user_id`
- All API endpoints validate the JWT token's `user_id` against the requested operation
- Database queries are scoped by `user_id` to prevent unauthorized access

### Data Integrity
- All user_id fields must be validated against the authenticated user's identity
- No direct modification of user_id is allowed through API operations
- Timestamps are managed by the system, not by client requests