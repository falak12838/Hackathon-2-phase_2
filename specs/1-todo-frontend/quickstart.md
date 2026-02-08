# Quickstart Guide: Complete Todo Frontend Implementation

## Overview
This guide provides the essential information needed to set up, develop, and run the Complete Todo Frontend Implementation.

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Access to the backend API (running on http://localhost:8000)

## Setup Instructions

### 1. Clone and Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Configuration
Create a `.env.local` file in the frontend root with the following:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
```

The application will be available at http://localhost:3000

## Key Commands

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run linter
npm run prettier     # Format code
```

## Project Structure Reference

### Pages (App Router)
- `/login` - User login page
- `/signup` - User registration page
- `/dashboard` - Main dashboard for authenticated users
- `/tasks` - Task listing page
- `/tasks/new` - Create new task page
- `/tasks/[id]/edit` - Edit existing task page

### Core Components
- `/components/auth/` - Authentication-related components
- `/components/tasks/` - Task management components
- `/components/ui/` - Reusable UI components
- `/components/layout/` - Layout and structural components

### Utilities
- `/lib/api.ts` - Centralized API client with JWT handling
- `/middleware.ts` - Authentication middleware for route protection

## Development Workflow

### Adding New Features
1. Create new components in the appropriate directory under `/components/`
2. Add new pages in the `/app/` directory following the App Router convention
3. Update the centralized API client in `/lib/api.ts` if new endpoints are needed
4. Follow the Server Component default approach, only using Client Components where interactivity is required

### Authentication Flow
1. User accesses protected routes
2. Middleware checks authentication status
3. If unauthenticated, redirects to `/login`
4. After successful authentication, user gains access to protected routes

### API Integration
1. All API calls must go through the centralized client in `/lib/api.ts`
2. JWT tokens are automatically attached to all requests
3. Error handling is managed centrally
4. User ID is extracted from the Better Auth session

## Testing the Application

### Manual Testing
1. Visit http://localhost:3000
2. Register a new account via `/signup`
3. Log in with your credentials
4. Navigate to `/tasks` to view/create tasks
5. Verify that unauthenticated access to protected routes redirects to login

### Key User Flows
- User registration and authentication
- Task creation, viewing, editing, and deletion
- Protected route access control
- Responsive design across device sizes

## Troubleshooting

### Common Issues
- **API Connection Errors**: Verify backend is running on http://localhost:8000
- **Authentication Problems**: Check that Better Auth is properly configured
- **Route Protection Not Working**: Ensure middleware.ts is correctly implemented
- **Styling Issues**: Verify Tailwind CSS is properly configured

### Debugging Tips
- Check browser developer tools for console errors
- Verify environment variables are correctly set
- Confirm backend API endpoints are accessible
- Review authentication state in browser storage