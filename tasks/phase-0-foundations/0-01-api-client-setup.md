# Task 01: API Client Setup

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-00 (Project Scaffold)
**Reference:** `documentation/ROADMAP-web-b2b.md §0.4.6`, `documentation/ARCHITECTURE.md §3.3, §4`

---

## Objective

Set up a typed API client for Web B2B using `orval` to generate TanStack Query hooks from the backend's OpenAPI spec. Web B2B uses TanStack Query (not `openapi-fetch`) because the dashboard's data-heavy UI benefits from built-in caching, background refetching, and mutation state management.

## Deliverables

### 1. Install dependencies

- [ ] Install `orval` (dev dependency)
- [ ] Install `@tanstack/react-query` (runtime dependency)
- [ ] Install `axios` (runtime dependency)
- [ ] Install `@tanstack/react-query-devtools` (dev dependency)

### 2. Orval configuration

- [ ] Create `orval.config.ts` at project root:
  - Input: backend `docs/openapi.json` (file path or URL)
  - Output: `src/api/generated/`
  - Client: `axios`
  - Mode: `tags` (one file per OpenAPI tag)
  - Override: TanStack Query hooks enabled
- [ ] Configure codegen script in `package.json`: `"api:generate": "orval"`
- [ ] First codegen run: generate hooks from backend `docs/openapi.json`

### 3. Axios client setup

- [ ] Create `src/api/client.ts` — configured Axios instance:
  - Base URL from `NEXT_PUBLIC_API_URL`
  - Request interceptor: attach JWT `Authorization: Bearer <token>` header from session storage / cookie
  - Response interceptor: on 401, attempt silent token refresh; on refresh failure, redirect to `/login`
- [ ] Ensure the Axios instance is exported and referenced in the orval config as the custom client

### 4. TanStack Query setup

- [ ] Create `src/store/query-client.ts` — singleton `QueryClient` with sensible defaults:
  - `staleTime: 60_000` (1 min) — dashboard data doesn't need to be real-time
  - `retry: 1`
- [ ] Wrap root layout (`src/app/layout.tsx`) with `<QueryClientProvider client={queryClient}>`
- [ ] Add `<ReactQueryDevtools />` gated by `process.env.NODE_ENV === 'development'`

### 5. Generated output hygiene

- [ ] Add `src/api/generated/` to `.gitignore` (regenerated on demand, not committed)
- [ ] Document in `README.md`: run `pnpm api:generate` after pulling backend spec changes

## Acceptance Criteria

- `pnpm api:generate` runs without errors and produces hook files in `src/api/generated/`
- `src/api/client.ts` exports a configured Axios instance with JWT interceptor wired
- `src/api/generated/` is listed in `.gitignore` and not tracked by git
- `<QueryClientProvider>` wraps the app root; React Query Devtools visible in development
- `pnpm type-check` passes with generated types in place
