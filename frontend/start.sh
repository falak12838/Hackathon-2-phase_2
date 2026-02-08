#!/bin/bash
echo "Starting Todo App Frontend..."
echo "Checking environment variables..."

# Verify required environment variables
if [ -z "$NEXT_PUBLIC_BETTER_AUTH_URL" ] || [ -z "$NEXT_PUBLIC_API_BASE_URL" ] || [ -z "$BETTER_AUTH_SECRET" ]; then
    echo "Error: Missing required environment variables"
    echo "Please ensure .env file has:"
    echo "  NEXT_PUBLIC_BETTER_AUTH_URL"
    echo "  NEXT_PUBLIC_API_BASE_URL"
    echo "  BETTER_AUTH_SECRET"
    echo "  DATABASE_URL"
    exit 1
fi

echo "Environment variables verified."

# Start the development server
npm run dev
