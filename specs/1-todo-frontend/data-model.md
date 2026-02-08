# Data Model: Complete Todo Frontend Implementation

## Overview
This document defines the data structures and entities for the Complete Todo Frontend Implementation, derived from the feature specification requirements.

## Key Entities

### User
Represents an authenticated person with email and password credentials, identified by a unique ID from the authentication system.

**Fields**:
- id: string (unique identifier from authentication system)
- email: string (user's email address)
- createdAt: Date (timestamp when user was created)
- updatedAt: Date (timestamp when user was last updated)

**Validation Rules**:
- Email must be a valid email format
- ID must be unique across all users

### Task
Represents a user's personal todo item with properties like title, description, completion status, and timestamp, associated with a specific user ID.

**Fields**:
- id: string (unique identifier for the task)
- userId: string (foreign key linking to the user who owns the task)
- title: string (the task title/name)
- description: string (optional detailed description of the task)
- completed: boolean (whether the task is completed or not)
- createdAt: Date (timestamp when task was created)
- updatedAt: Date (timestamp when task was last updated)

**Validation Rules**:
- Title must be non-empty string
- UserId must correspond to an existing user
- Completed must be a boolean value
- Task must be owned by the authenticated user making the request

## State Transitions

### Task Completion States
- **Incomplete** → **Complete**: When user marks task as complete
- **Complete** → **Incomplete**: When user unmarks task as complete

### User Authentication States
- **Unauthenticated** → **Authenticated**: After successful login/signup
- **Authenticated** → **Unauthenticated**: After logout or session expiry

## Relationships
- **User** (1) → **Task** (Many): A user can have multiple tasks
- **Task** (Many) → **User** (1): Each task belongs to a single user

## API Data Structures

### Task Request Body (for creation/update)
```
{
  title: string,
  description?: string,
  completed?: boolean
}
```

### Task Response Body
```
{
  id: string,
  userId: string,
  title: string,
  description: string,
  completed: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### User Session Object (from Better Auth)
```
{
  user: {
    id: string,
    email: string
  },
  accessToken: string
}
```

## Frontend State Models

### Task Form State
```
{
  title: string,
  description: string,
  completed: boolean,
  errors: {
    title?: string,
    description?: string
  },
  submitting: boolean
}
```

### Authentication Form State
```
{
  email: string,
  password: string,
  errors: {
    email?: string,
    password?: string,
    general?: string
  },
  submitting: boolean
}
```

## Validation Rules Summary

### Task Validations
- Title is required and must be at least 1 character
- Description is optional but if provided must be under 1000 characters
- Completed field defaults to false if not provided
- User ID must match the authenticated user's ID

### User Validations
- Email must be valid email format
- Password must meet security requirements (handled by Better Auth)
- User can only access their own tasks