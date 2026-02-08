# Todo Backend

Backend API for the Todo application built with FastAPI and PostgreSQL.

## Setup

1. Clone the repository
2. Navigate to the backend directory: `cd backend`
3. Create a virtual environment: `python -m venv venv`
4. Activate the virtual environment:
   - On Windows: `venv\Scripts\activate`
   - On macOS/Linux: `source venv/bin/activate`
5. Install dependencies: `pip install -r requirements.txt`
6. Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```
7. Set up your Neon PostgreSQL database and update the `NEON_DB_URL` in `.env`

## Running the Application

```bash
# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Start the development server
uvicorn app.main:app --reload --port 8000
```

The application will be available at `http://localhost:8000`.

## API Endpoints

### Health Check
- `GET /health` - Check if the service is healthy

### Task Management
- `GET /api/{user_id}/tasks` - Get all tasks for a user
- `POST /api/{user_id}/tasks` - Create a new task for a user
- `PUT /api/{user_id}/tasks/{id}` - Update an existing task
- `DELETE /api/{user_id}/tasks/{id}` - Delete a task
- `PATCH /api/{user_id}/tasks/{id}/complete` - Toggle task completion status

### Authentication

All task endpoints require a valid JWT token in the `Authorization` header:

```
Authorization: Bearer <jwt-token>
```

The user ID in the JWT token must match the `user_id` in the URL for authorization.

## Environment Variables

- `NEON_DB_URL`: PostgreSQL database URL for Neon
- `BETTER_AUTH_SECRET`: Secret for verifying JWT tokens
- `BETTER_AUTH_URL`: URL for Better Auth service

## Running Tests

```bash
# Install development dependencies
pip install -r dev-requirements.txt

# Run all tests
pytest

# Run tests with coverage
pytest --cov=app
```

## Dependencies

- FastAPI: Modern, fast web framework for building APIs with Python 3.7+
- SQLModel: Library for interacting with SQL databases from Python
- Neon PostgreSQL: Serverless PostgreSQL for modern applications
- Better Auth: Authentication solution for JWT token management
- Pydantic: Data validation and settings management using Python type hints

## Development

To contribute to this project:

1. Create a new branch for your feature: `git checkout -b feature-name`
2. Make your changes
3. Add tests if applicable
4. Run tests to ensure everything works: `pytest`
5. Submit a pull request

## Troubleshooting

### Common Issues

- **Database Connection**: Ensure `NEON_DB_URL` in your `.env` file is correct
- **Authentication**: Verify that JWT tokens are properly formatted and not expired
- **CORS Errors**: Check that the frontend URL in `main.py` matches your frontend's address

### Debugging

- Enable SQL query logging by setting `DB_ECHO=true` in your `.env` file
- Check the application logs for any errors
- Verify that all environment variables are properly set

## Deployment

For production deployment:

1. Ensure all environment variables are properly configured
2. Use a production WSGI/ASGI server like Gunicorn or Uvicorn
3. Set up proper logging and monitoring
4. Configure SSL certificates for HTTPS