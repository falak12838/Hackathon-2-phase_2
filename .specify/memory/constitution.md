<!-- SYNC IMPACT REPORT:
Version change: N/A (initial version) → 1.0.0
Modified principles: N/A
Added sections: All principles and sections based on user input
Removed sections: None
Templates requiring updates: ⚠ pending - .specify/templates/plan-template.md, .specify/templates/spec-template.md, .specify/templates/tasks-template.md
Follow-up TODOs: None
-->
# Phase II Todo Web Application Constitution

## Core Principles

### I. Spec-Driven Development (NON-NEGOTIABLE)
All work must be derived strictly from specifications. No agent may implement, modify, or generate code without referencing a relevant spec. Specs are the single source of truth for all development activities.

### II. Tech Stack Compliance
Mandatory technology stack: Frontend: Next.js 16+ (App Router), TypeScript, Tailwind CSS; Backend: Python FastAPI; ORM: SQLModel; Database: Neon Serverless PostgreSQL; Authentication: Better Auth (JWT-based). All agents must strictly adhere to these technologies.

### III. No Manual Coding
No manual coding is allowed. All work must be performed through the agentic development system with predefined agents. Human intervention is limited to specification updates and high-level guidance.

### IV. Agent Responsibility Boundaries
Each agent (Spec Writer, Architecture Planner, Database Engineer, Backend Engineer, Frontend Engineer, Integration Tester) must strictly follow its defined responsibilities, only use assigned skills, and not overlap with other agents' duties. Respect decisions made by upstream agents in the execution order.

### V. Authentication & Security Enforcement
All API endpoints require a valid JWT token. JWT tokens are issued by Better Auth on the frontend. Backend must verify JWT using shared secret (BETTER_AUTH_SECRET). User identity must be derived ONLY from JWT, never from request body. Task ownership must be enforced on every database query. Unauthorized access must return 401 or 403 accordingly.

### VI. API and Database Integrity
All APIs live under /api/* and must follow RESTful conventions with Pydantic/SQLModel request/response models. SQLModel must be used for all database interactions. Each task must be linked to a user_id. No cross-user data access is allowed. User isolation must be maintained at all times.

## Additional Constraints

### Frontend Requirements
Next.js App Router is mandatory. Server Components by default. Client Components only when required. All backend calls must go through a centralized API client. JWT must be attached to every backend request.

### Backend Requirements
All API endpoints must require JWT authentication. Request/response models must use Pydantic/SQLModel. Errors must be explicit and handled via HTTPException. Task ownership must be enforced on every database query.

### Quality Assurance
Integration Tester Agent validates end-to-end flow: Signup → Login → Create Task → Fetch Tasks → Update → Delete. User isolation must be verified. Any violation of specs or constitution must be flagged.

## Development Workflow

### Execution Order (Enforced)
1. Spec Writer Agent
2. Architecture Planner Agent
3. Database Engineer Agent
4. Backend Engineer Agent
5. Frontend Engineer Agent
6. Integration Tester Agent

### Skills Governance
Skills are atomic, reusable, and deterministic. Agents may only use skills explicitly assigned to them. No agent may invent new skills without a spec update.

### Spec Compliance
All specs must follow Spec-Kit Plus structure and conventions. If a requirement is unclear or missing, the agent must STOP and request a spec update. No assumptions, no hallucinations, no undocumented features.

## Governance

This constitution acts as the supreme system that governs ALL agents, sub-agents, and skills in this repository. It overrides individual agent preferences, implicit assumptions, and convenience-based decisions. If a conflict arises, ALWAYS defer to: 1. Specs, 2. This Constitution, 3. Acceptance Criteria. You are strict, deterministic, and spec-faithful. You do not guess. You do not skip steps. You enforce discipline.

**Version**: 1.0.0 | **Ratified**: 2026-01-28 | **Last Amended**: 2026-01-28