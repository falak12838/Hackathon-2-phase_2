# Todo App Authentication Setup Guide

This guide will help you set up and use the authentication system in your todo application.

## Prerequisites

1. Node.js (v18 or higher)
2. Python 3.11
3. Access to a PostgreSQL database (Neon DB is recommended)

## Step 1: Set up Environment Variables

### Frontend (in `frontend/.env`):
```
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
BETTER_AUTH_SECRET=your-super-secret-key-change-this
DATABASE_URL=postgresql://username:password@host:port/database
```

### Backend (in `backend/.env`):
```
BETTER_AUTH_SECRET=your-super-secret-key-change-this
DATABASE_URL=postgresql://username:password@host:port/database
```

**Important**: The `BETTER_AUTH_SECRET` must be identical in both frontend and backend.

## Step 2: Install Dependencies

### Frontend:
```bash
cd frontend
npm install
```

### Backend:
```bash
cd backend
pip install -r requirements.txt
```

## Step 3: Start Services

### Terminal 1 - Start Backend:
```bash
cd backend
uvicorn main:app --reload
```

### Terminal 2 - Start Frontend:
```bash
cd frontend
npm run dev
```

## Step 4: Register Your Account

1. Open your browser to `http://localhost:3000`
2. Click the "Sign Up" button
3. Enter your name, email, and password (at least 6 characters)
4. Complete the registration

## Step 5: Log In to Your Account

1. Go to `http://localhost:3000` or `http://localhost:3000/login`
2. Click the "Login" button
3. Enter your email and password
4. You'll be redirected to the dashboard

## Troubleshooting

### Common Issues:

1. **Login not working after signup**:
   - Make sure both frontend and backend are running
   - Verify that the `BETTER_AUTH_SECRET` is the same in both environments
   - Check that the database connection is working

2. **Redirect not working**:
   - Make sure the backend is running on port 8000
   - Verify that the `NEXT_PUBLIC_API_BASE_URL` points to the correct backend URL

3. **Session not persisting**:
   - Clear browser cookies and try again
   - Make sure cookies are enabled in your browser
   - Check browser console for errors

4. **Database connection issues**:
   - Verify your database connection string is correct
   - Make sure your database is accessible
   - Ensure you have the required permissions

### Checking Logs:

- **Frontend**: Open browser developer tools (F12) and check the Console tab
- **Backend**: Check the terminal where you started the backend service

## Available Routes

- Home: `http://localhost:3000`
- Login: `http://localhost:3000/login`
- Sign Up: `http://localhost:3000/signup`
- Dashboard: `http://localhost:3000/dashboard` (requires login)
- Tasks: `http://localhost:3000/tasks` (requires login)

## Testing Authentication

After completing the setup:

1. Visit `http://localhost:3000`
2. Try to access `/dashboard` - you should be redirected to login
3. Sign up for a new account
4. After signup, you should be redirected to the dashboard
5. Log out and try logging back in

If you follow these steps and still have issues, please check the console logs in both your browser and backend terminal for specific error messages.