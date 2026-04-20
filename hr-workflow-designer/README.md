# HR Workflow Designer

Production-style full-stack HR workflow platform where admins can design, validate, persist, import/export, and simulate workflows such as onboarding and leave approval.

## What Was Implemented

- Full-stack monorepo with React + Express + PostgreSQL + Prisma
- Visual workflow canvas with drag/drop nodes using React Flow
- Custom node types: Start, Task, Approval, Automated, End
- Dynamic right-panel node forms with React Hook Form + Zod
- Frontend and backend validation (graph + node config + automation references)
- Workflow CRUD persistence (nodes/edges stored relationally)
- Workflow simulation sandbox with step-by-step execution logs
- Automation actions API with dynamic action parameters
- Workflow JSON import/export
- Dashboard with search, status badges, timestamps, edit/delete
- Seed data:
  - Automation actions
  - Employee Onboarding workflow
  - Leave Approval workflow

## Tech Stack

### Frontend
- React + TypeScript (Vite)
- React Flow (`@xyflow/react`)
- Tailwind CSS
- Zustand
- React Hook Form + Zod
- Axios

### Backend
- Node.js + Express + TypeScript
- Layered architecture (routes/controllers/services/repositories)
- Prisma ORM
- Zod request validation
- Logging + error middleware

### Database
- PostgreSQL
- Prisma migrations + seed scripts

## Architecture Overview

### Backend flow
`Route -> Controller -> Service -> Repository -> Prisma -> PostgreSQL`

### Frontend flow
`Page -> Components -> Zustand Store -> Services(API) -> Backend`

## Folder Structure

```text
hr-workflow-designer/
  apps/
    api/
      prisma/
        schema.prisma
        seed.ts
      src/
        config/
        controllers/
        routes/
        services/
        repositories/
        validators/
        middleware/
        mappers/
        utils/
    web/
      src/
        pages/
        components/
          canvas/
          nodes/
          forms/
          simulation/
          layout/
          workflow-list/
        hooks/
        store/
        services/
        types/
        utils/
```

## Database Schema Summary

Main entities:

- `workflows`
- `workflow_nodes`
- `workflow_edges`
- `automation_actions`
- `simulation_runs`
- `simulation_step_logs`
- `users` (optional ownership extension)

Key enums:

- `WorkflowStatus`: `DRAFT | ACTIVE | ARCHIVED`
- `NodeType`: `START | TASK | APPROVAL | AUTOMATED | END`
- `SimulationStatus`: `RUNNING | COMPLETED | FAILED`
- `StepStatus`: `SUCCESS | PENDING_MANUAL | APPROVED | REJECTED | FAILED`

## API Endpoints

Base: `/api`

### Workflows
- `GET /workflows`
- `GET /workflows/:id`
- `POST /workflows`
- `PUT /workflows/:id`
- `DELETE /workflows/:id`
- `POST /workflows/import`
- `GET /workflows/:id/export`

### Automations
- `GET /automations`

### Simulation
- `POST /simulations/run`

### Health
- `GET /health`

## Validation Rules Implemented

- Exactly one Start node
- At least one End node
- Start has no incoming edges
- End has no outgoing edges
- Broken edge detection
- Disconnected node warnings
- Cycle detection
- Required config checks by node type
- Automated node action and required params validated backend-side

## Setup Instructions

## 1) Prerequisites

- Node.js 20+
- npm 10+
- Docker (optional, for local Postgres)

## 2) Install dependencies

From repo root:

```bash
npm install
npm install --workspace @hr-workflow-designer/api
npm install --workspace @hr-workflow-designer/web
```

## 3) Start PostgreSQL

Option A: Docker (recommended)

```bash
docker compose up -d
```

Option B: local Postgres instance

Use this DB URL format:

`postgresql://postgres:postgres@localhost:5432/hr_workflow_designer?schema=public`

## 4) Environment variables

Backend:

- copy `apps/api/.env.example` to `apps/api/.env`

Frontend:

- copy `apps/web/.env.example` to `apps/web/.env`

## 5) Generate Prisma client, migrate, seed

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

## 6) Run backend + frontend together

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000/api`

## 7) Build both apps

```bash
npm run build
```

## Environment Variables

### `apps/api/.env`

- `PORT` (default `4000`)
- `NODE_ENV` (`development`/`test`/`production`)
- `CLIENT_ORIGIN` (comma-separated allowed origins)
- `DATABASE_URL` (PostgreSQL connection string)

### `apps/web/.env`

- `VITE_API_BASE_URL` (default `/api` with Vite proxy)

## Sample Seed Data

### Automation Actions
- `send_email`
- `generate_doc`
- `notify_slack`
- `create_ticket`

### Workflows
- Employee Onboarding
- Leave Approval

## Optional Improvements Remaining

- Auth/roles (HR admin, reviewer)
- Undo/redo timeline in canvas store
- Unit/integration/e2e test suite
- Swagger/OpenAPI generation
- CI pipeline + quality gates
- Server-side pagination/filter enhancements
- Real-time collaboration / optimistic locking

## Assumptions

- Single-tenant demo setup
- Simulation engine is mocked and deterministic for demo behavior
- Workflow graph update uses full replace strategy (nodes/edges rewritten on update)
- Frontend uses local app state; server remains source of truth after save/load