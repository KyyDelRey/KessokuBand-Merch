# R3B E-Commerce (Fullstack)

Monorepo e-commerce application with a **Nuxt 3** storefront/admin frontend and a **Go (Gin + GORM)** REST API backend, backed by **MySQL**. The root uses **Bun** for orchestration scripts.

## Overview

- **Frontend:** Nuxt 3, Vue 3, Pinia, Tailwind CSS (with a Neo-Brutalist / Kessoku-themed UI)
- **Backend:** Go (`gin-gonic/gin`), GORM, MySQL driver, JWT auth, CORS
- **Dev tooling (root):** Bun scripts + a dev TUI (`scripts/dev-tui.ts`); backend hot reload via **Air** (`backend/.air.toml`)
- **Package manager notes:** root uses Bun; frontend also has a `bun.lock` (you can use Bun or npm/pnpm/yarn consistently per folder if you prefer—commands below show both common options)

## Repository layout

```
.
├── backend/          # Go API (module: ecommerce-backend)
│   ├── cmd/          # entrypoint(s)
│   ├── internal/     # app code
│   ├── .air.toml     # Air config
│   └── .env.example  # example env (copy to .env)
├── frontend/         # Nuxt 3 app
├── scripts/          # root dev helpers (e.g. dev-tui.ts)
├── package.json      # root scripts (Bun)
└── README.md
```

## Prerequisites

- **Bun** (recommended for root scripts): https://bun.sh
- **Go** (version aligned with `backend/go.mod`, e.g. Go 1.26.x as specified there)
- **MySQL** (local or remote)
- **Air** (for `bun run dev:backend` / `air`): https://github.com/air-verse/air  
  Install example: `go install github.com/air-verse/air@latest`

## Environment variables

### Backend (`backend/.env`)

Copy from `backend/.env.example` and fill in values (database, JWT secret, etc.):

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` for your MySQL and app settings (refer to `.env.example` for keys used by the project).

### Frontend (`frontend/.env`)

If the frontend needs API base URL or other config, create `frontend/.env` as required by `nuxt.config.ts` / runtime config (commonly something like `NUXT_PUBLIC_API_BASE` or a custom key—check `frontend/nuxt.config.ts` for the current variable names).

## Install dependencies

From the repository root:

```bash
bun install
```

Frontend dependencies (if not installed by your workflow):

```bash
cd frontend
bun install
# or: npm install
```

Backend uses Go modules:

```bash
cd backend
go mod download
```

## Running locally

### Option A: Dev TUI (root)

From repo root:

```bash
bun run dev
```

This runs `scripts/dev-tui.ts` (orchestrates dev processes as defined in that script).

### Option B: Run services separately

**Backend** (with Air, from repo root):

```bash
bun run dev:backend
```

Equivalent to running Air in `backend/` (see `package.json`). Ensure `backend/.env` exists and MySQL is reachable.

**Frontend** (from repo root):

```bash
bun run dev:frontend
```

Equivalent to `cd frontend && bun run dev` (Nuxt dev server, typically `http://localhost:3000`).

## Build

Production build for the frontend (from repo root):

```bash
bun run build
```

This runs `cd frontend && bun run build` (Nuxt). Deploy the output according to your hosting (Node/Nitro preset) and run the backend binary separately as appropriate for your environment.

## Useful scripts (root `package.json`)

| Script | Description |
|--------|-------------|
| `bun run dev` | Start dev orchestration TUI |
| `bun run dev:backend` | Run backend in watch mode (`cd backend && air`) |
| `bun run dev:frontend` | Run Nuxt dev server |
| `bun run build` | Build frontend (`frontend` package) |
| `bun run typecheck` | `bun check` (root TypeScript check if configured) |

## Tech stack (quick reference)

- **API:** Go 1.26 (per `backend/go.mod`), Gin, GORM (MySQL), JWT, godotenv, CORS middleware
- **Web:** Nuxt 3.15, Vue 3.5, Pinia, Tailwind CSS 3, lucide-vue-next

## License

Private / coursework project unless stated otherwise in the repository.