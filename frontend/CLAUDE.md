# Todo Frontend - Claude Code Instructions

## Project Overview
This is the frontend for the Todo Full-Stack Web Application built with Next.js 16+ (App Router), TypeScript, and Tailwind CSS. It uses Better Auth for authentication and communicates with a FastAPI backend via REST API.

## Tech Stack
- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth (JWT-based)
- **State Management**: React / Server Components
- **API Style**: REST (communicating with FastAPI backend)

## Project Structure
```
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   ├── tasks/
│   │   ├── page.tsx
│   │   ├── new/
│   │   │   └── page.tsx
│   │   └── [id]/
│   │       └── edit/
│   │           └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── SignupForm.tsx
│   ├── tasks/
│   │   ├── TaskList.tsx
│   │   ├── TaskItem.tsx
│   │   └── TaskForm.tsx
│   ├── ui/
│   │   ├── Navigation.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   └── layout/
│       └── ProtectedLayout.tsx
├── lib/
│   └── api.ts
├── styles/
├── CLAUDE.md
└── middleware.ts
```

## Key Components

### Authentication
- **Better Auth**: Used for user authentication and session management
- **LoginForm**: Handles user login functionality
- **SignupForm**: Handles user registration functionality
- **ProtectedLayout**: Wrapper component for authenticated-only content
- **middleware.ts**: Route protection middleware

### Task Management
- **TaskList**: Displays user's task list
- **TaskItem**: Individual task component with actions
- **TaskForm**: Form for creating and editing tasks
- **API Client**: Centralized API client in `/lib/api.ts` that handles all backend communication with JWT authentication

## API Integration
- All API calls go through the centralized client in `/lib/api.ts`
- JWT tokens are automatically attached to all requests using `Authorization: Bearer <token>`
- User ID is extracted from Better Auth session for API endpoints
- Proper error handling for 401, 403, and validation errors

## Component Architecture
- **Server Components**: Default for pages and data fetching
- **Client Components**: Only where interactivity is required (forms, toggles, state management)
- **Reusable Components**: Auth forms, task components, UI elements

## Styling
- **Tailwind CSS**: Utility-first styling approach
- **Responsive Design**: Mobile-first with responsive utilities
- **Consistent Design**: Reusable UI components with consistent styling

## Running the Application
1. Ensure the backend is running on `http://localhost:8000`
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Application will be available at `http://localhost:3000`

## Environment Variables
- `NEXT_PUBLIC_API_BASE_URL`: Backend API base URL (default: `http://localhost:8000`)
- `NEXT_PUBLIC_BETTER_AUTH_URL`: Better Auth URL (default: `http://localhost:3000`)

## Key Functionality
- User registration and login with Better Auth
- Secure JWT-based authentication
- Protected routes and dashboard access
- Task CRUD operations (Create, Read, Update, Delete)
- Task completion toggling
- Responsive design for desktop and mobile
- Loading states and error handling