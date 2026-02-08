from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from jose import jwt
from datetime import datetime, timedelta
from pydantic import BaseModel
from ..core.config import settings
from typing import Optional

router = APIRouter()

class TokenExchangeRequest(BaseModel):
    betterAuthUserId: str
    email: Optional[str] = None

@router.post("/auth/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    """
    Login endpoint that returns a JWT token compatible with the task endpoints.
    In a real implementation, you would verify the user's credentials against a database.
    For this demo, we'll just create a token for any user.
    """
    # In a real app, you would verify credentials here
    # For this demo, we'll just create a token
    
    # Generate a user ID (in a real app, this would come from your user database)
    user_id = form_data.username  # Using username as user ID for simplicity
    
    # Create JWT token
    expire = datetime.utcnow() + timedelta(minutes=settings.access_token_expire_minutes)
    to_encode = {
        "sub": user_id,  # Subject (user identifier)
        "userId": user_id,  # Include userId as expected by the backend
        "exp": expire.timestamp(),
        "iat": datetime.utcnow().timestamp()
    }
    
    token = jwt.encode(to_encode, settings.better_auth_secret, algorithm=settings.algorithm)
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user_id": user_id
    }

# Endpoint to exchange BetterAuth session for backend JWT token
@router.post("/auth/exchange")
async def exchange_token(token_data: TokenExchangeRequest):
    """
    Exchange a BetterAuth session token for a backend-compatible JWT token.
    """
    better_auth_user_id = token_data.betterAuthUserId
    email = token_data.email
    
    if not better_auth_user_id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="BetterAuth user ID is required"
        )
    
    # Create JWT token for backend
    expire = datetime.utcnow() + timedelta(minutes=settings.access_token_expire_minutes)
    to_encode = {
        "sub": better_auth_user_id,
        "userId": better_auth_user_id,  # This is what the backend expects
        "email": email,
        "exp": expire.timestamp(),
        "iat": datetime.utcnow().timestamp()
    }
    
    jwt_token = jwt.encode(to_encode, settings.better_auth_secret, algorithm=settings.algorithm)
    
    return {
        "token": jwt_token,
        "user_id": better_auth_user_id
    }