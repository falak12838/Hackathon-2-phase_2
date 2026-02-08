# Quickstart Guide: Backend Todo Application

## Prerequisites

- Python 3.11 or higher
- pip package manager
- Neon PostgreSQL account and database URL
- Better Auth configured for JWT generation

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd todo-full-stack-web-app
```

### 2. Navigate to the backend directory
```bash
cd backend
```

### 3. Create and activate virtual environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 4. Install dependencies
```bash
pip install -r requirements.txt
```

### 5. Set up environment variables
Copy the example environment file:
```bash
cp .env.example .env
```

Then edit `.env` and provide your values:
```bash
NEON_DB_URL=your_neon_database_url
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:8000  # or your deployed URL
```

### 6. Run the application
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend will be available at `http://localhost:8000`

## API Endpoints

Once running, the following endpoints will be available:

### Task Management
- `GET /api/{user_id}/tasks` - Retrieve all tasks for a user
- `POST /api/{user_id}/tasks` - Create a new task for a user
- `PUT /api/{user_id}/tasks/{id}` - Update an existing task
- `DELETE /api/{user_id}/tasks/{id}` - Delete a task
- `PATCH /api/{user_id}/tasks/{id}/complete` - Toggle task completion status

### Health Check
- `GET /health` - Check API health status

## Testing

To run tests:
```bash
pytest tests/
```

To run tests with coverage:
```bash
pytest tests/ --cov=app/
```

## Development

### Running in Development Mode
The application supports hot reloading during development:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Database Migrations
To create and apply database migrations:
```bash
# This will be implemented as part of the setup
```

## Environment Variables

Required environment variables:

- `NEON_DB_URL`: Connection string for Neon PostgreSQL database
- `BETTER_AUTH_SECRET`: Secret key used to verify JWT tokens from Better Auth
- `BETTER_AUTH_URL`: URL of the application (used for some auth configurations)

## Frontend Integration

This backend is designed to work with the corresponding frontend at `http://localhost:3000`.
CORS is configured to allow requests from this origin.

## Troubleshooting

### Common Issues

**Database Connection Errors**:
- Verify your NEON_DB_URL is correct
- Check that your Neon database is accessible
- Ensure your IP/network allows connections to Neon

**Authentication Failures**:
- Confirm your BETTER_AUTH_SECRET matches the one used in the frontend
- Verify that JWT tokens are correctly passed in the Authorization header as "Bearer {token}"

**Port Already in Use**:
- Check if another process is using port 8000
- Change the port in the uvicorn command if needed

## Files Structure

Key files in the backend:

- `app/main.py`: Main FastAPI application
- `app/models/task.py`: Task database model
- `app/schemas/task.py`: Request/response validation schemas
- `app/routes/tasks.py`: Task-related API endpoints
- `app/services/task_service.py`: Business logic for tasks
- `app/core/database.py`: Database connection and session management
- `app/core/security.py`: Authentication and security utilities
- `app/dependencies/auth.py`: JWT validation dependency