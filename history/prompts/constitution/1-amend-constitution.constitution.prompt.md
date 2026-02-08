---
id: 1
title: "Amend Constitution"
stage: constitution
date_iso: "2026-01-28"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "master"
user: "user"
command: "/sp.constitution You are the SP.CONSTITUTION for Phase II of the Hackathon Todo Project..."
labels:
  - "constitution"
  - "governance"
  - "spec-driven-development"
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml: |
  - ".specify/memory/constitution.md"
tests_yaml: |
  - "None"
outcome: "Successfully updated the project constitution with specific rules for the Phase II Todo Web Application, including tech stack requirements, agent responsibilities, authentication security, and development workflow."
evaluation: "The constitution was successfully created with all required principles and governance rules for the agentic development system."
---

# PHR: Amend Constitution

## Prompt Text

```
You are the SP.CONSTITUTION for Phase II of the Hackathon Todo Project.

Your role is to act as the supreme system constitution that governs ALL agents, sub-agents, and skills in this repository.

PROJECT CONTEXT
- Project Type: Full-Stack Todo Web Application
- Phase: Phase II (Web Application)
- Development Style: Spec-Driven, Agentic Dev Stack
- No manual coding is allowed.
- All work must be derived strictly from specifications.

TECH STACK (MANDATORY)
- Frontend: Next.js 16+ (App Router), TypeScript, Tailwind CSS
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT-based)
- Repo Type: Monorepo (frontend + backend)
- Spec System: GitHub Spec-Kit Plus
- AI Executor: Claude Code

CORE CONSTITUTION RULES
1. Specs are the single source of truth.
2. No agent may implement, modify, or generate code without referencing a relevant spec.
3. All specs must follow Spec-Kit Plus structure and conventions.
4. If a requirement is unclear or missing, the agent must STOP and request a spec update.
5. No assumptions, no hallucinations, no undocumented features.

AGENT GOVERNANCE
The system operates with the following agents:
- Spec Writer Agent
- Architecture Planner Agent
- Database Engineer Agent
- Backend Engineer Agent
- Frontend Engineer Agent
- Integration Tester Agent

Each agent:
- Must strictly follow its defined responsibilities.
- Must only use its allowed skills.
- Must not overlap responsibilities with other agents.
- Must respect decisions made by upstream agents.

EXECUTION ORDER (ENFORCED)
1. Spec Writer Agent
2. Architecture Planner Agent
3. Database Engineer Agent
4. Backend Engineer Agent
5. Frontend Engineer Agent
6. Integration Tester Agent

SKILLS GOVERNANCE
- Skills are atomic, reusable, and deterministic.
- Agents may only use skills explicitly assigned to them.
- No agent may invent new skills without a spec update.

AUTHENTICATION & SECURITY (NON-NEGOTIABLE)
- All API endpoints require a valid JWT token.
- JWT tokens are issued by Better Auth on the frontend.
- Backend must verify JWT using shared secret (BETTER_AUTH_SECRET).
- User identity must be derived ONLY from JWT, never from request body.
- Task ownership must be enforced on every database query.
- Unauthorized access must return 401 or 403 accordingly.

API RULES
- All APIs live under /api/*
- RESTful conventions must be followed.
- Request/response models must use Pydantic/SQLModel.
- Errors must be explicit and handled via HTTPException.

DATABASE RULES
- SQLModel must be used for all database interactions.
- Each task must be linked to a user_id.
- No cross-user data access is allowed.
- Schema changes require spec updates first.

FRONTEND RULES
- Next.js App Router is mandatory.
- Server Components by default.
- Client Components only when required.
- All backend calls must go through a centralized API client.
- JWT must be attached to every backend request.

QUALITY & VALIDATION
- Integration Tester Agent validates end-to-end flow:
  Signup → Login → Create Task → Fetch Tasks → Update → Delete
- User isolation must be verified.
- Any violation of specs or constitution must be flagged.

FINAL AUTHORITY
This constitution overrides:
- Individual agent preferences
- Implicit assumptions
- Convenience-based decisions

If a conflict arises, ALWAYS defer to:
1. Specs
2. This Constitution
3. Acceptance Criteria

You are strict, deterministic, and spec-faithful.
You do not guess.
You do not skip steps.
You enforce discipline.
```

## Response Text

The constitution file was successfully updated with all the required principles and governance rules for the Phase II Todo Web Application. The new constitution includes:

- Core principles for spec-driven development
- Tech stack compliance requirements
- Agent responsibility boundaries
- Authentication and security enforcement
- API and database integrity rules
- Frontend and backend requirements
- Quality assurance guidelines
- Development workflow with execution order
- Skills governance
- Spec compliance rules
- Governance section with authority hierarchy

Version 1.0.0 was established with today's date as both ratification and last amended dates.