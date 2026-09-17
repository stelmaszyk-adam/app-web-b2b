# Task 02: Mock Environment (MSW)

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-01 (API Client Setup)
**Reference:** `documentation/ROADMAP-web-b2b.md §0.4.7`, `documentation/ARCHITECTURE.md §5.2.1`

---

## Objective

Set up Mock Service Worker (MSW) to intercept API requests in the browser during development. This allows frontend feature work to proceed independently of backend availability, using realistic mock data that matches the OpenAPI spec.

## Deliverables

### 1. Install MSW

- [x] Install `msw` (dev dependency)
- [x] Run `npx msw init public/` to generate `public/mockServiceWorker.js`
- [x] Add `public/mockServiceWorker.js` to `.gitignore` (auto-generated)

### 2. MSW browser setup

- [x] Create `src/mocks/browser.ts` — MSW browser service worker setup:
  ```ts
  import { setupWorker } from "msw/browser";
  import { handlers } from "./handlers";
  export const worker = setupWorker(...handlers);
  ```
- [x] Create `src/mocks/handlers/index.ts` — barrel export of all handler modules
- [x] Create initial handler stubs for core B2B endpoints:
  - `src/mocks/handlers/auth.ts` — login, register, refresh, logout
  - `src/mocks/handlers/venues.ts` — list venues, get venue, update venue
  - `src/mocks/handlers/events.ts` — list events, get event, create event, update event, delete event
  - `src/mocks/handlers/push.ts` — send notification, list sent notifications
  - `src/mocks/handlers/analytics.ts` — follower stats, event views, clicks

### 3. MSW server setup (for tests)

- [x] Create `src/mocks/server.ts` — MSW Node server setup for Jest/Vitest:
  ```ts
  import { setupServer } from "msw/node";
  import { handlers } from "./handlers";
  export const server = setupServer(...handlers);
  ```

### 4. Environment toggle

- [x] Read `NEXT_PUBLIC_API_MOCKING` env variable in `src/app/layout.tsx` (or a dedicated `src/lib/msw-init.ts`):
  - If `true` (and browser environment): dynamically import and start the MSW worker
  - Import must be dynamic to prevent MSW from being bundled in production
- [x] Add `.env.mock` file with `NEXT_PUBLIC_API_MOCKING=true`
- [x] Add `pnpm dev:mock` script to `package.json`:
  ```
  "dev:mock": "NEXT_PUBLIC_API_MOCKING=true next dev -p 3002"
  ```

### 5. Mock data fixtures

- [x] Create `src/mocks/fixtures/` directory with realistic Polish-language data:
  - `venues.ts` — 2-3 sample venues (bar, club, gallery) with Polish names and addresses
  - `events.ts` — 5-10 sample events across categories (music, nightlife, arts_culture)
  - `user.ts` — organizer account fixture

## Acceptance Criteria

- `pnpm dev:mock` starts the app with MSW active (console log: `[MSW] Mocking enabled`)
- API calls from the browser are intercepted by MSW handlers, not hitting a real backend
- `pnpm dev` (without `:mock`) runs without MSW (no service worker registered)
- MSW server setup exists for future Jest/Vitest test usage
- `pnpm build` succeeds — MSW is excluded from the production bundle
