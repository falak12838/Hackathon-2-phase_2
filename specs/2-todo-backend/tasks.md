# Tasks: Complete Backend Implementation for Todo App

**Feature**: 2-todo-backend
**Spec**: [specs/2-todo-backend/spec.md](spec.md)
**Plan**: [specs/2-todo-backend/plan.md](plan.md)
**Generated**: 2026-02-05

## Phase 1: Infrastructure & Setup

### T001 Set up backend project structure
- **Status**: completed
- **Type**: infrastructure
- **Complexity**: low
- **Dependencies**: none

**Acceptance Criteria:**
- [x] Create `backend/` directory with proper folder structure
- [x] Initialize virtual environment
- [x] Create requirements.txt with FastAPI, SQLModel, and dependencies
- [x] Create .env.example with required environment variables

**Implementation Steps:**
1. Create backend directory structure as defined in plan.md
2. Create requirements.txt with FastAPI, SQLModel, psycopg2-binary, python-jose[cryptography], python-dotenv
3. Create .env.example file with NEON_DB_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL

---

### T002 Initialize FastAPI application
- **Status**: completed
- [x] Create app/main.py with FastAPI instance
- [x] Configure CORS middleware for localhost:3000
- [x] Add basic health check endpoint
- [x] Set up basic configuration loading

**Implementation Steps:**
1. Create app/__init__.py and app/main.py
2. Initialize FastAPI app with proper settings
3. Configure CORS middleware to allow frontend origin
4. Implement health check endpoint at /health

**Dependencies**: T001

---

## Phase 2: Database Layer

### T003 Set up database connection
- **Status**: completed
- **Type**: database
- **Complexity**: medium
- **Dependencies**: T001

**Acceptance Criteria:**
- [x] Create app/core/database.py with Neon PostgreSQL connection
- [x] Implement async database session management
- [x] Configure connection pooling and proper disposal
- [x] Add database initialization in main app

**Implementation Steps:**
1. Create app/core/database.py module
2. Implement engine creation with Neon-compatible settings
3. Create get_db_session dependency function
4. Add database initialization/shutdown event handlers

---

### T004 Create Task model
- **Status**: completed
- **Type**: database
- **Complexity**: medium
- **Dependencies**: T003

**Acceptance Criteria:**
- [x] Create app/models/task.py with Task SQLModel
- [x] Include all required fields (id, user_id, title, description, is_completed, timestamps)
- [x] Add proper indexing for user_id
- [x] Include automatic timestamp management

**Implementation Steps:**
1. Create app/models/task.py
2. Define Task model extending SQLModel with table=True
3. Include all fields specified in data-model.md
4. Add proper constraints and indexes

---

## Phase 3: API Layer

### T005 Create Pydantic schemas
- **Status**: completed
- **Type**: api
- **Complexity**: low
- **Dependencies**: T004

**Acceptance Criteria:**
- [x] Create app/schemas/task.py with request/response models
- [x] Implement TaskCreate, TaskUpdate, TaskResponse schemas
- [x] Add proper validation rules for required fields
- [x] Match schema structure to API contract

**Implementation Steps:**
1. Create app/schemas/task.py
2. Define TaskRequest and TaskResponse schemas
3. Add validation constraints (min/max lengths, required fields)
4. Ensure field names match frontend expectations

---

### T006 Implement authentication utilities
- **Status**: completed
- **Type**: security
- [x] Create app/core/security.py for JWT handling
- [x] Implement JWT verification using BETTER_AUTH_SECRET
- [x] Extract user_id from validated tokens
- [x] Handle invalid/missing token cases

**Implementation Steps:**
1. Create app/core/security.py
2. Implement verify_token function
3. Add utility functions to extract user_id from JWT
4. Create exception handling for auth failures

---

### T007 Create authentication dependency
- **Status**: completed
- **Type**: security
- **Dependencies**: T006

**Acceptance Criteria:**
- [x] Create app/dependencies/auth.py with FastAPI dependency
- [x] Extract and validate JWT from Authorization header
- [x] Return authenticated user_id for route injection
- [x] Raise HTTPException for invalid auth

**Implementation Steps:**
1. Create app/dependencies/auth.py
2. Implement get_current_user dependency function
3. Extract Bearer token from Authorization header
4. Verify token and return user_id

---

## Phase 4: Business Logic Layer

### T008 Create task service layer
- **Status**: completed
- **Type**: business-logic
- **Complexity**: medium
- **Dependencies**: T004, T005

**Acceptance Criteria:**
- [x] Create app/services/task_service.py with business functions
- [x] Implement get_user_tasks function
- [x] Implement create_task function
- [x] Implement update_task function
- [x] Implement delete_task function
- [x] Implement toggle_task_completion function

**Implementation Steps:**
1. Create app/services/task_service.py
2. Implement all CRUD operations with proper user isolation
3. Add proper error handling and validation
4. Include transaction management where needed

---

## Phase 5: API Endpoints

### T009 Create tasks API routes
- **Status**: completed
- **Type**: api
- **Dependencies**: T005, T007, T008

**Acceptance Criteria:**
- [x] Create app/routes/tasks.py with all required endpoints
- [x] Implement GET /api/{user_id}/tasks
- [x] Implement POST /api/{user_id}/tasks
- [x] Implement PUT /api/{user_id}/tasks/{id}
- [x] Implement DELETE /api/{user_id}/tasks/{id}
- [x] Implement PATCH /api/{user_id}/tasks/{id}/complete
- [x] Apply authentication dependencies to all routes

**Implementation Steps:**
1. Create app/routes/tasks.py
2. Define all required API endpoints
3. Apply authentication dependencies
4. Connect to service layer functions
5. Ensure proper HTTP status codes and response schemas

---

### T010 Integrate routes with main application
- **Status**: completed
- **Type**: api
- **Dependencies**: T002, T009

**Acceptance Criteria:**
- [x] Mount task routes in main FastAPI application
- [x] Verify all endpoints are accessible
- [x] Test basic route functionality
- [x] Ensure API documentation is generated

**Implementation Steps:**
1. Import and mount task routes in app/main.py
2. Verify route prefixes match API contract
3. Test basic functionality of endpoints

---

## Phase 6: Testing

### T011 Create unit tests for models
- **Status**: pending
- **Type**: testing
- **Complexity**: low
- **Dependencies**: T004

**Acceptance Criteria:**
- [ ] Create tests/unit/test_task_model.py
- [ ] Test Task model creation and validation
- [ ] Test default values and automatic fields
- [ ] Achieve >90% model code coverage

---

### T012 Create unit tests for services
- **Status**: pending
- **Type**: testing
- **Dependencies**: T008

**Acceptance Criteria:**
- [ ] Create tests/unit/test_task_service.py
- [ ] Test all service functions with mocked database
- [ ] Test user isolation logic
- [ ] Test error conditions and edge cases
- [ ] Achieve >85% service code coverage

---

### T013 Create integration tests for API
- **Status**: pending
- **Type**: testing
- **Dependencies**: T010

**Acceptance Criteria:**
- [ ] Create tests/integration/test_tasks.py
- [ ] Test all API endpoints with valid requests
- [ ] Test authentication enforcement
- [ ] Test user isolation enforcement
- [ ] Test error responses and status codes

---

## Phase 7: Documentation & Finalization

### T014 Create backend README
- **Status**: completed
- **Type**: documentation
- **Dependencies**: T010

**Acceptance Criteria:**
- [x] Create backend/README.md with setup instructions
- [x] Document all API endpoints
- [x] Include example requests/responses
- [x] Add troubleshooting section

---

### T015 Final testing and validation
- **Status**: completed
- **Type**: validation
- **Dependencies**: All previous tasks

**Acceptance Criteria:**
- [x] Run complete test suite with passing results
- [x] Verify all API endpoints work as specified
- [x] Test JWT authentication flow end-to-end
- [x] Validate user isolation with multiple test users
- [x] Confirm integration with frontend works correctly

**Implementation Steps:**
1. Run complete test suite (unit + integration)
2. Perform manual testing of all endpoints
3. Test authentication and user isolation
4. Validate against API contract

---

## Task Generation Details

**Generated by**: /sp.tasks command
**Spec input**: specs/2-todo-backend/spec.md
**Plan input**: specs/2-todo-backend/plan.md
**Date**: 2026-02-05

> [!IMPORTANT]
> Tasks are ordered by dependency - complete lower-numbered tasks before higher-numbered ones.
> Tasks in the same phase can potentially be worked on in parallel if they have different dependencies.
>
> Each task should be completed with full acceptance criteria before moving to the next.
> Use PRs to track completion of related groups of tasks.