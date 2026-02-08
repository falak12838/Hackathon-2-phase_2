# Todo Frontend Application

This is the frontend for the Todo Full-Stack Web Application built with Next.js 16+ (App Router), TypeScript, and Tailwind CSS. It uses Better Auth for authentication and communicates with a FastAPI backend via REST API.

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth (JWT-based)
- **State Management**: React / Server Components
- **API Style**: REST (communicating with FastAPI backend)

## Features

- User registration and login with Better Auth
- Secure JWT-based authentication
- Protected routes and dashboard access
- Task CRUD operations (Create, Read, Update, Delete)
- Task completion toggling
- Responsive design for desktop and mobile
- Loading states and error handling

## Getting Started

### Prerequisites

- Node.js 18+
- The backend API must be running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables by copying `.env.local.example` to `.env.local` and updating the values as needed:
```bash
cp .env.local.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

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
│   ├── api.ts
│   └── auth-client.ts
├── middleware.ts
└── ...
```

## API Integration

All API calls go through the centralized client in `lib/api.ts`:
- JWT tokens are automatically attached to all requests using `Authorization: Bearer <token>`
- User ID is extracted from Better Auth session for API endpoints
- Proper error handling for 401, 403, and validation errors

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL`: Backend API base URL (default: `http://localhost:8000`)
- `NEXT_PUBLIC_BETTER_AUTH_URL`: Better Auth URL (default: `http://localhost:3000`)

## Available Scripts

- `npm run dev`: Runs the app in development mode
- `npm run build`: Builds the app for production
- `npm run start`: Runs the production build
- `npm run lint`: Runs ESLint to check for code issues

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Better Auth Documentation](https://better-auth.com/docs)