# UI/UX Specification

## Pages Structure

### Authentication Pages
1. **Signup Page** (`/signup`)
   - Email field
   - Password field
   - Name field (optional)
   - Submit button
   - Link to login page

2. **Login Page** (`/login`)
   - Email field
   - Password field
   - Submit button
   - Link to signup page

### Main Application Pages
3. **Dashboard Page** (`/dashboard`)
   - Welcome message with user name
   - Summary of tasks (total, completed, pending)
   - Quick navigation to task list

4. **Task List Page** (`/tasks`)
   - Filter controls (All, Active, Completed)
   - List of tasks with:
     - Checkbox to mark complete/incomplete
     - Task title
     - Task description
     - Created date
     - Action buttons (Edit, Delete)
   - "Add Task" button
   - Empty state when no tasks exist

5. **Create Task Page** (`/tasks/new`)
   - Title input field (required)
   - Description textarea (optional)
   - "Save" button
   - "Cancel" button (goes back to task list)

6. **Edit Task Page** (`/tasks/[id]/edit`)
   - Title input field (pre-filled)
   - Description textarea (pre-filled)
   - "Save" button
   - "Cancel" button (goes back to task list)
   - "Delete" button

## Components

### Layout Components
- **Header**: Contains logo, navigation links, user profile dropdown
- **Navigation**: Sidebar with links to dashboard, tasks, settings
- **Footer**: Copyright info, links to terms/privacy

### Task Components
- **Task Card**: Displays individual task with title, description, completion status
- **Task Form**: Reusable form for creating/editing tasks
- **Filter Bar**: Controls to filter tasks (all/active/completed)
- **Empty State**: Friendly message when no tasks exist

## Design System

### Color Palette
- Primary: Blue (#3B82F6)
- Secondary: Gray (#6B7280)
- Success: Green (#10B981)
- Danger: Red (#EF4444)
- Warning: Yellow (#F59E0B)
- Background: White (#FFFFFF)
- Surface: Light gray (#F9FAFB)

### Typography
- Font Family: Inter, system-ui, sans-serif
- Headings: Bold weight
- Body: Regular weight
- Line height: 1.5 for readability

### Spacing
- Base unit: 8px
- Small: 4px
- Medium: 16px
- Large: 24px
- Extra Large: 32px

### Responsive Design
- Mobile-first approach
- Breakpoints:
  - Mobile: 0px - 768px
  - Tablet: 768px - 1024px
  - Desktop: 1024px+

## User Flows

### Authentication Flow
1. User visits homepage
2. If not logged in, redirected to login
3. User enters credentials
4. If valid, redirected to dashboard
5. If invalid, error message displayed

### Task Management Flow
1. User navigates to tasks page
2. Sees list of their tasks
3. Can filter tasks by completion status
4. Can mark tasks as complete/incomplete
5. Can create new tasks
6. Can edit existing tasks
7. Can delete tasks

## Accessibility
- Semantic HTML elements
- Proper heading hierarchy
- ARIA labels for interactive elements
- Keyboard navigation support
- Sufficient color contrast
- Focus indicators for interactive elements