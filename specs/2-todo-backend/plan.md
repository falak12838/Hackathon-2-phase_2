# Implementation Plan: Complete Backend for Todo App

**Branch**: `2-todo-backend` | **Date**: 2026-02-05 | **Spec**: [specs/2-todo-backend/spec.md](../2-todo-backend/spec.md)
**Input**: Feature specification from `/specs/[2-todo-backend]/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementation of a complete Python FastAPI backend for the Todo application with Neon PostgreSQL database, Better Auth JWT integration, and secure task management. The system will enforce user isolation, provide REST API endpoints for full CRUD operations, and ensure data security through authentication and authorization mechanisms.

## Technical Context

**Language/Version**: Python 3.11
**Primary Dependencies**: FastAPI, SQLModel, Neon PostgreSQL driver, Better Auth JWT libraries
**Storage**: Neon Serverless PostgreSQL database
**Testing**: pytest for unit and integration testing
**Target Platform**: Linux/Mac/Windows server environment
**Project Type**: Web backend service
**Performance Goals**: API response times under 2 seconds, 99.9% uptime during normal operation
**Constraints**: Must handle JWT verification, enforce user isolation, return appropriate HTTP status codes, connect to Neon database, support CORS for localhost:3000
**Scale/Scope**: Support multiple concurrent users with secure task isolation

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- ✅ Spec-Driven Development: Following specifications from `/specs/2-todo-backend/spec.md`
- ✅ Tech Stack Compliance: Using Python FastAPI, SQLModel, Neon PostgreSQL, Better Auth (JWT)
- ✅ Authentication & Security: All endpoints will require JWT verification, enforcing user isolation
- ✅ API & Database Integrity: Using RESTful conventions with Pydantic/SQLModel models, enforcing user_id relationships
- ✅ Quality Assurance: Will implement proper error handling and testing strategies

## Project Structure

### Documentation (this feature)

```text
specs/2-todo-backend/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI application entry point
│   ├── models/                 # SQLModel database models
│   │   ├── __init__.py
│   │   ├── task.py             # Task model definition
│   │   └── user.py             # User model if needed
│   ├── schemas/                # Pydantic request/response schemas
│   │   ├── __init__.py
│   │   ├── task.py             # Task request/response schemas
│   │   └── user.py             # User schemas
│   ├── routes/                 # API route definitions
│   │   ├── __init__.py
│   │   ├── tasks.py            # Task-related endpoints
│   │   └── health.py           # Health check endpoint
│   ├── services/               # Business logic layer
│   │   ├── __init__.py
│   │   ├── task_service.py     # Task business logic
│   │   └── auth_service.py     # Authentication utilities
│   ├── core/                   # Configuration and core utilities
│   │   ├── __init__.py
│   │   ├── config.py           # Configuration settings
│   │   ├── database.py         # Database connection and session management
│   │   └── security.py         # Security utilities (JWT handling)
│   └── dependencies/           # FastAPI dependency injection
│       ├── __init__.py
│       └── auth.py             # Authentication dependency functions
├── tests/
│   ├── __init__.py
│   ├── conftest.py             # Pytest configuration
│   ├── unit/                   # Unit tests
│   │   ├── test_task_model.py
│   │   └── test_task_schemas.py
│   ├── integration/            # Integration tests
│   │   ├── test_auth.py
│   │   └── test_tasks.py
│   └── fixtures/               # Test data fixtures
│       └── sample_data.py
├── .env.example              # Example environment variables
├── .gitignore
├── requirements.txt          # Python dependencies
├── dev-requirements.txt      # Development dependencies
├── Dockerfile                # Container configuration
├── docker-compose.yml        # Docker compose for development
└── README.md                 # Backend documentation
```

**Structure Decision**: Option 2: Web application structure selected with separate backend directory containing FastAPI application with layered architecture (models, schemas, routes, services, core, dependencies).

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Layered architecture | Maintains separation of concerns and testability | Direct integration without layers would create tightly coupled code |

---

## 🧠 COMPLETE BACKEND IMPLEMENTATION PLAN

Based on the requirements, here is the detailed execution plan covering all aspects of the backend implementation:

## 1️⃣ Project Initialization Plan

1. Create `backend/` directory in the project root
2. Set up virtual environment with Python 3.11+
3. Install FastAPI framework and uvicorn ASGI server
4. Install SQLModel for ORM/database modeling
5. Install psycopg2-binary for PostgreSQL connectivity
6. Install python-jose[cryptography] for JWT handling
7. Install python-multipart for form data handling
8. Create `requirements.txt` with all dependencies
9. Create `.env.example` with required environment variables:
   - NEON_DB_URL
   - BETTER_AUTH_SECRET
   - BETTER_AUTH_URL
10. Configure environment variable loading with python-dotenv
11. Create main FastAPI application instance in `app/main.py`
12. Set up CORS middleware to allow localhost:3000 frontend

## 2️⃣ Backend Architecture Plan

The backend will follow a clean architecture pattern with clear separation of concerns:

- `/app/models` → SQLModel ORM models for database tables
- `/app/schemas` → Pydantic models for request/response validation
- `/app/routes` → FastAPI route handlers/endpoints
- `/app/services` → Business logic and data processing
- `/app/core` → Configuration, database connections, security utilities
- `/app/dependencies` → FastAPI dependency injection functions

Request lifecycle:
Client request → FastAPI router → Authentication middleware → Service layer → Database operations → Response schema → Client response

## 3️⃣ Database Implementation Plan

1. Configure Neon PostgreSQL connection using SQLModel/SQLAlchemy
2. Create engine with connection pooling settings suitable for Neon
3. Implement session management with proper context managers
4. Set up async database operations support
5. Define table creation and migration strategy
6. Implement proper connection lifecycle management
7. Configure connection timeout and retry settings
8. Set up automated timestamp fields (created_at, updated_at)
9. Create indexes for frequently queried fields (user_id)
10. Plan migration system for future schema changes

## 4️⃣ Data Model Execution Plan

Task model will include:
- id (UUID primary key)
- user_id (string foreign key, indexed)
- title (string, required)
- description (string, optional)
- is_completed (boolean, default false)
- created_at (datetime, auto-generated)
- updated_at (datetime, auto-generated and updated)

User identification will come from JWT token, not stored in database (aligns with Better Auth).

## 5️⃣ Authentication Integration Plan

1. Create JWT verification utility functions
2. Extract Bearer token from Authorization header
3. Decode and verify JWT using BETTER_AUTH_SECRET
4. Extract user_id from verified token payload
5. Handle token expiration and invalid signature cases
6. Return appropriate error responses (401/403) for auth failures
7. Create FastAPI dependency to inject authenticated user data

## 6️⃣ Authorization & User Isolation Plan

1. Implement user_id validation in each endpoint
2. Compare token's user_id with the requested user_id parameter
3. Block cross-user access attempts with 403 Forbidden responses
4. Verify ownership during database queries (WHERE user_id = token_user_id)
5. Create middleware to ensure user isolation across all operations
6. Log unauthorized access attempts for security monitoring

## 7️⃣ API Endpoint Execution Plan

For each endpoint:

**GET /api/{user_id}/tasks**:
- Validate authentication and authorization
- Verify user_id in token matches route parameter
- Query database for tasks belonging to user_id
- Return task list with proper response schema

**POST /api/{user_id}/tasks**:
- Validate authentication and authorization
- Verify user_id in token matches route parameter
- Validate request body against TaskRequest schema
- Create new task record with user_id and provided data
- Return created task with 201 Created status

**PUT /api/{user_id}/tasks/{id}**:
- Validate authentication and authorization
- Verify user_id in token matches route parameter
- Verify task exists and belongs to user_id
- Validate request body against TaskRequest schema
- Update task record with provided data
- Return updated task

**DELETE /api/{user_id}/tasks/{id}**:
- Validate authentication and authorization
- Verify user_id in token matches route parameter
- Verify task exists and belongs to user_id
- Delete task record from database
- Return 204 No Content

**PATCH /api/{user_id}/tasks/{id}/complete**:
- Validate authentication and authorization
- Verify user_id in token matches route parameter
- Verify task exists and belongs to user_id
- Toggle is_completed field
- Return updated task

## 8️⃣ Business Logic Layer Plan

Services to be implemented:

- `task_service.py` containing:
  - get_user_tasks(user_id, db_session)
  - create_task(user_id, task_data, db_session)
  - update_task(task_id, user_id, task_data, db_session)
  - delete_task(task_id, user_id, db_session)
  - toggle_task_completion(task_id, user_id, db_session)

Each service function will handle transaction management and proper error handling.

## 9️⃣ Frontend Integration Plan

1. Configure CORS middleware to allow requests from localhost:3000
2. Ensure response formats match API contract defined in spec
3. Use proper HTTP status codes (200, 201, 204, 401, 403, 404, 422)
4. Format responses as JSON matching Task schema from OpenAPI spec
5. Handle JWT token from Authorization header consistently
6. Provide error messages in standardized format for frontend consumption

## 🔟 Security Enforcement Plan

1. Mandatory JWT authentication for all endpoints
2. Input validation using Pydantic schemas to prevent injection
3. User isolation enforcement at database query level
4. Proper error responses without sensitive information leakage
5. Rate limiting implementation to prevent abuse
6. Sanitized logging to prevent sensitive data exposure
7. Secure password handling (via Better Auth, not implemented in backend)

## 1️⃣1️⃣ Testing & Validation Plan

1. Unit tests for each service function using pytest
2. Integration tests for all API endpoints
3. JWT authentication flow testing
4. User isolation testing (ensure users can't access others' data)
5. Database operation testing with fixtures
6. Error condition testing (401, 403, 404 responses)
7. Frontend integration testing via API contract verification

## 1️⃣2️⃣ Deployment Readiness Plan

1. Environment configuration for different environments (dev/staging/prod)
2. Proper logging configuration for production monitoring
3. Health check endpoint implementation
4. Docker containerization for consistent deployments
5. Documentation for deployment process
6. Performance monitoring considerations
7. Configuration for Uvicorn production server

This implementation plan ensures a complete, secure, and well-structured backend for the todo application following the required specifications.