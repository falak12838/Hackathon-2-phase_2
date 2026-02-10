# Database Specification

## Database Schema

### Users Table (Managed by Better Auth)
```sql
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_completed ON tasks(completed);
```

## Relationships
- Tasks.user_id references Users.id (foreign key constraint)
- Each task belongs to exactly one user
- Users can have zero or many tasks

## Constraints
- Tasks.title cannot be null
- Tasks.completed defaults to false
- Both created_at and updated_at are automatically managed

## Access Patterns
- Retrieve all tasks for a specific user
- Retrieve a specific task by ID for a specific user
- Create a new task for a specific user
- Update a specific task for a specific user
- Delete a specific task for a specific user
- Update completion status of a specific task for a specific user

## Security Considerations
- All queries must be filtered by user_id
- Users cannot access tasks belonging to other users
- Authentication required for all operations