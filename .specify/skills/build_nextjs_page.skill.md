# Skill: build_nextjs_page
**Purpose**: Creates a new Next.js page with proper routing and component structure

## Parameters
- `page_name`: Name of the page (e.g., "dashboard", "tasks")
- `route_path`: Route path in the app directory structure (e.g., "/dashboard", "/tasks/[id]")
- `component_name`: Name of the main component
- `dependencies`: List of required dependencies/components
- `styling`: Styling approach (Tailwind CSS classes, etc.)

## Implementation
1. Creates page file in the appropriate app directory location
2. Sets up React component with proper structure
3. Imports required dependencies
4. Applies specified styling
5. Implements basic page functionality

## Example Usage
```python
build_nextjs_page(
    page_name="TaskList",
    route_path="/tasks",
    component_name="TaskListPage",
    dependencies=["TaskCard", "FilterBar"],
    styling="Tailwind CSS"
)
```

## Validation
- Page file created in correct location
- Component properly structured
- Dependencies imported correctly
- Styling applied consistently
- Page accessible via route