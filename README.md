# Todo Full-Stack Web Application

A modern multi-user todo application with authentication, built with Next.js, FastAPI, and Better Auth.

## Tech Stack

- **Frontend**: Next.js 16+, TypeScript, Tailwind CSS
- **Backend**: FastAPI, Python
- **Database**: PostgreSQL (Neon Serverless)
- **Authentication**: Better Auth
- **ORM**: SQLModel

## Features

- User authentication and authorization
- Multi-user support with proper data isolation
- Full CRUD operations for tasks
- Responsive UI with filtering capabilities
- JWT-based authentication flow

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.9+
- PostgreSQL database (or Neon Serverless account)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment and activate it:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Copy the environment example and configure your settings:
```bash
cp .env.example .env
```

5. Update the `.env` file with your database URL and other settings:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/todo_db
SECRET_KEY=your-super-secret-key-here-make-it-long-and-random
BETTER_AUTH_SECRET=shared-secret-key-for-jwt-verification
BETTER_AUTH_URL=http://localhost:3000
```

6. Run the backend server:
```bash
python main.py
```

The backend will start on `http://localhost:8000`.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Copy the environment example and configure your settings:
```bash
cp .env.local.example .env.local
```

4. Update the `.env.local` file with your settings:
```env
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_SECRET=shared-secret-key-for-jwt-verification
```

5. Run the development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`.

## API Endpoints

The backend provides the following authenticated endpoints:

- `GET    /api/{user_id}/tasks` - Retrieve user's tasks
- `POST   /api/{user_id}/tasks` - Create new task for user
- `GET    /api/{user_id}/tasks/{id}` - Get specific task
- `PUT    /api/{user_id}/tasks/{id}` - Update specific task
- `DELETE /api/{user_id}/tasks/{id}` - Delete specific task
- `PATCH  /api/{user_id}/tasks/{id}/complete` - Toggle task completion

All endpoints require JWT authentication in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Authentication Flow

1. User authenticates via Better Auth on the frontend
2. Better Auth issues JWT token
3. Frontend attaches token to API requests
4. FastAPI middleware validates JWT using shared secret
5. User ID extracted from token for authorization
6. All queries filtered by authenticated user

## Database Schema

### Tasks Table
- id (Primary Key)
- user_id (Foreign Key to Users)
- title (String, not null)
- description (Text, nullable)
- completed (Boolean, default: false)
- created_at (DateTime, default: now)
- updated_at (DateTime, default: now, onupdate: now)

## Security Features

- JWT required on all routes
- Missing token → 401 Unauthorized
- Validate token user vs URL user_id
- Users access only their own tasks
- Proper HTTP error responses

## Running Tests

### Backend Tests
```bash
cd backend
python -m pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Deployment

For production deployment:

1. Set up environment variables for production
2. Configure your PostgreSQL database (recommended: Neon Serverless)
3. Deploy the backend to a cloud provider (AWS, GCP, Azure, etc.)
4. Deploy the frontend to Vercel, Netlify, or similar platform
5. Ensure both services share the same `BETTER_AUTH_SECRET`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License.