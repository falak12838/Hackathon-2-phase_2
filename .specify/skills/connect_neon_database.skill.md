# Skill: connect_neon_database
**Purpose**: Configures connection to Neon Serverless PostgreSQL database with connection pooling

## Parameters
- `connection_string`: Database connection string
- `pool_size`: Maximum number of connections in pool (default: 5)
- `max_overflow`: Maximum number of overflow connections (default: 10)
- `pool_timeout`: Timeout for getting connection from pool (default: 30)
- `pool_recycle`: Recycle connections after this many seconds (default: 3600)

## Implementation
1. Creates database engine with connection pooling
2. Configures session maker
3. Sets up connection parameters for Neon
4. Implements connection health checks
5. Adds proper error handling for connection failures

## Example Usage
```python
connect_neon_database(
    connection_string=os.getenv("DATABASE_URL"),
    pool_size=5,
    max_overflow=10,
    pool_timeout=30,
    pool_recycle=3600
)
```

## Validation
- Connection established successfully
- Connection pooling configured
- Health checks implemented
- Error handling in place