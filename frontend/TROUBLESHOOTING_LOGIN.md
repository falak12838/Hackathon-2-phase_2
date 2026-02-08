# Troubleshooting Authentication Issues

## Quick Check: Are Services Running?

### 1. Check if Backend is Running
Open a terminal and run:
```bash
cd backend
python -c "import sys; print(sys.version)"
pip list | grep -E "(fastapi|better-auth|sqlmodel|jwt)"
```

Then start the backend:
```bash
cd backend
uvicorn main:app --reload
```

Look for these signs of success in the terminal:
- "Started server process"
- "Application startup complete."
- "Uvicorn running on http://127.0.0.1:8000"

### 2. Check if Frontend is Running
Open another terminal and run:
```bash
cd frontend
npm run dev
```

Look for these signs of success in the terminal:
- "Ready in X ms"
- "Local: http://localhost:3000"

## Common Fixes for Login Issues

### Fix 1: Restart Both Services
Sometimes services need a fresh restart:
1. Stop both frontend and backend (Ctrl+C in both terminals)
2. Start backend first: `cd backend && uvicorn main:app --reload`
3. Wait 10 seconds for it to fully start
4. Start frontend: `cd frontend && npm run dev`

### Fix 2: Clear Browser Data
- Clear your browser's cookies and cache for localhost
- Or open an incognito/private window to test

### Fix 3: Check Environment Variables Match
Both frontend/.env and backend/.env should have:
- Same `BETTER_AUTH_SECRET`
- Correct `DATABASE_URL` (same as in backend)
- `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000` in frontend

### Fix 4: Test Database Connection
Try connecting to your database using a database client to ensure it's accessible.

## Testing the Authentication Flow

1. **First Time User**: Go to http://localhost:3000/signup to create an account
2. **Returning User**: Go to http://localhost:3000/login to sign in
3. **Verify Success**: After login, you should be redirected to http://localhost:3000/dashboard

## What to Look For in Console Logs

### Backend Terminal Should Show:
- Request logs when you visit pages
- No database connection errors
- No JWT validation errors

### Frontend Terminal Should Show:
- No build errors
- Hot reload working

### Browser Console (F12) Should Show:
- No JavaScript errors
- Successful API calls to authentication endpoints
- No CORS errors

## If Still Not Working

If you've tried all the above and still can't log in, please:

1. Share the specific error message you're seeing
2. Check both terminal windows for error messages
3. Check your browser's console (F12) for errors
4. Verify that both services are running on the correct ports

## Quick Test Commands

Run these commands to verify your setup:

```bash
# Test backend is accessible
curl http://localhost:8000/docs

# Test frontend is accessible
open http://localhost:3000 (or manually visit in browser)
```

Remember: The authentication system is already implemented in your code. The issue is likely with service configuration or startup rather than missing functionality.