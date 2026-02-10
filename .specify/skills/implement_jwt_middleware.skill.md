# Skill: implement_jwt_middleware
**Purpose**: Implements JWT authentication middleware for FastAPI applications

## Parameters
- `secret_key`: JWT secret key for token verification
- `algorithm`: Algorithm used for token signing (default: "HS256")
- `header_name`: Name of the header containing the token (default: "Authorization")

## Implementation
1. Creates JWT verification function
2. Implements middleware class/function
3. Extracts user ID from token payload
4. Adds user context to request
5. Handles invalid/expired tokens appropriately

## Example Usage
```python
implement_jwt_middleware(
    secret_key=os.getenv("JWT_SECRET_KEY"),
    algorithm="HS256",
    header_name="Authorization"
)
```

## Validation
- Token properly decoded and validated
- Invalid tokens return 401 Unauthorized
- Expired tokens handled correctly
- User ID extracted and attached to request