"""
Better Auth Integration Service
Handles integration with Better Auth for user management
"""
from typing import Optional
from fastapi import HTTPException, status
import httpx
from ..core.config import settings


async def verify_user_session(session_token: str) -> Optional[dict]:
    """
    Verify a session token with Better Auth service
    """
    if not settings.BETTER_AUTH_URL:
        # If no external auth service, rely on JWT verification
        return None
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{settings.BETTER_AUTH_URL}/api/session.verify",
                json={"sessionToken": session_token},
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                return response.json()
            else:
                return None
    except Exception:
        # If Better Auth service is unavailable, fall back to JWT verification
        return None


async def get_user_by_session(session_token: str) -> Optional[dict]:
    """
    Get user information using session token
    """
    # First try to verify with Better Auth service
    user_data = await verify_user_session(session_token)
    
    if user_data and user_data.get("valid"):
        return user_data.get("user")
    
    # If service verification fails, return None to trigger JWT verification
    return None