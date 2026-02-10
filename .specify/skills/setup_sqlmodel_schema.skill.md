# Skill: setup_sqlmodel_schema
**Purpose**: Sets up SQLModel database schema with proper relationships and constraints

## Parameters
- `model_name`: Name of the model to create
- `fields`: Dictionary of field definitions with types and constraints
- `table_name`: Custom table name (optional, defaults to snake_case of model_name)
- `indexes`: List of field names to index
- `relationships`: Dictionary of relationship definitions

## Implementation
1. Creates SQLModel class with proper inheritance
2. Defines fields with appropriate types and constraints
3. Sets up table configuration
4. Creates indexes for specified fields
5. Implements relationships if specified

## Example Usage
```python
setup_sqlmodel_schema(
    model_name="Task",
    fields={
        "title": {"type": "str", "nullable": False},
        "description": {"type": "str", "nullable": True},
        "completed": {"type": "bool", "default": False}
    },
    indexes=["user_id", "completed"],
    relationships={"user": {"type": "User", "foreign_key": "user.id"}}
)
```

## Validation
- Model inherits from SQLModel with appropriate config
- Field types and constraints properly applied
- Indexes created for performance
- Relationships properly defined
- Migrations script generated