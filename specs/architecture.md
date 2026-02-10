# Architecture Specification

## Tech Stack

### Backend
- **Framework**: FastAPI
- **ORM**: SQLModel
- **Database**: Neon Serverless PostgreSQL
- **Authentication**: Better Auth with JWT integration
- **Dependencies**: Pydantic, SQLAlchemy, psycopg2-binary

### Frontend
- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query
- **Authentication**: Better Auth client

## System Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │◄──►│   Backend        │◄──►│   Database      │
│   (Next.js)     │   │   (FastAPI)      │   │   (Neon PG)     │
└─────────────────┘   └──────────────────┘   └─────────────────┘
         │                      │                       │
         ▼                      ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│ Better Auth     │    │ JWT Middleware   │    │ User & Task     │
│ (Client)        │    │                  │    │ Tables          │
└─────────────────┘    └──────────────────┘   └─────────────────┘
```

## API Layer

### Authentication Flow
1. User authenticates via Better Auth on frontend
2. Better Auth issues JWT token
3. Frontend attaches token to API requests: `Authorization: Bearer <token>`
4. FastAPI middleware validates JWT using shared secret
5. User ID extracted from token for authorization

### REST API Endpoints
- `GET    /api/{user_id}/tasks` - Retrieve user's tasks
- `POST   /api/{user_id}/tasks` - Create new task for user
- `GET    /api/{user_id}/tasks/{id}` - Get specific task
- `PUT    /api/{user_id}/tasks/{id}` - Update specific task
- `DELETE /api/{user_id}/tasks/{id}` - Delete specific task
- `PATCH  /api/{user_id}/tasks/{id}/complete` - Toggle task completion

### Security Rules
- JWT required on all routes
- Missing token → 401 Unauthorized
- Validate token user vs URL user_id
- Users access only their own tasks
- Proper HTTP error responses

## Database Schema

### Users Table (Managed by Better Auth)
- id (Primary Key)
- email
- name
- created_at

### Tasks Table
- id (Primary Key)
- user_id (Foreign Key to Users)
- title (String, not null)
- description (Text, nullable)
- completed (Boolean, default: false)
- created_at (DateTime, default: now)
- updated_at (DateTime, default: now, onupdate: now)

### Indexes
- Index on user_id for efficient querying
- Index on completed for filtering

## Environment Variables

### Backend (.env)
- DATABASE_URL: Neon PostgreSQL connection string
- BETTER_AUTH_SECRET: Shared secret for JWT validation
- BETTER_AUTH_URL: Better Auth service URL

### Frontend (.env.local)
- NEXT_PUBLIC_BETTER_AUTH_URL: Better Auth service URL
- NEXT_PUBLIC_API_BASE_URL: Backend API base URL
- NEXT_PUBLIC_BETTER_AUTH_SECRET: Shared secret for client-side validation