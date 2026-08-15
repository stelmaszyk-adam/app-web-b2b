# Task 00: Project Scaffold

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** None
**Reference:** `documentation/ARCHITECTURE.md`, `documentation/ROADMAP-web-b2b.md §0`, `documentation/ARCHITECTURE.md §4, §5.1`

---

## Objective

Initialize the Next.js Web B2B project with all foundational tooling, configuration, and dev infrastructure required before any feature work begins. This is the organizer dashboard — the primary target is desktop (1024px+), with tablet and mobile as functional fallbacks.

## Deliverables

### 1. Initialize Next.js project

- [x] Create Next.js project with App Router and TypeScript strict mode (`create-next-app --typescript`)
- [x] Configure `tsconfig.json` with `strict: true`
- [x] Set up `pnpm` as package manager
- [x] Pin all dependency versions (no `^` or `~` prefixes)
- [x] Add `next.config.ts` (minimal config)
- [x] Set dev server port to `3002` (B2C: 3001, B2B: 3002, Admin: 3003)

### 2. Styling and component library

- [x] Install and configure Tailwind CSS
- [x] Install and configure shadcn/ui (using the Tailwind config as base)
- [x] Apply "Radiant Curator" design tokens (violet-tinted palette, Inter font) from `documentation/designs/DESIGN.md`
  - Primary: `#4900cc` / `#6134e3`
  - Secondary: `#8935b6` / `#8631b3`
  - Tertiary: `#880643` / `#a8275a`
  - Surface: `#fcf8ff`
- [x] Configure Tailwind for dark mode (`class` strategy — toggled via `<html class="dark">`)

### 3. Dev tooling

- [x] Configure ESLint (Next.js recommended config)
- [x] Configure Prettier
- [x] Set up Husky + lint-staged (ESLint + Prettier on staged files)
- [x] Add `.env.example` as environment template:
  - `NEXT_PUBLIC_API_URL`
  - `NEXT_PUBLIC_API_MOCKING=false`
- [x] Add `.gitignore` (node_modules, .next, .env.local, coverage, src/api/generated)

### 4. Folder structure

- [x] Create `src/app/` — App Router pages and layouts
- [x] Create `src/components/` — shared UI components
- [x] Create `src/components/ui/` — shadcn/ui primitives
- [x] Create `src/lib/` — utilities and helpers
- [x] Create `src/api/` — API client and generated types
- [x] Create `src/hooks/` — shared custom hooks
- [x] Create `src/store/` — TanStack Query client setup

### 5. Scripts in `package.json`

- [x] `pnpm dev` — start dev server (http://localhost:3002)
- [x] `pnpm build` — production build
- [x] `pnpm lint` — ESLint
- [x] `pnpm type-check` — `tsc --noEmit`
- [x] `pnpm api:generate` — regenerate typed API client from OpenAPI spec via orval
- [x] Note: `pnpm dev:mock` script will be added in task 0-02 (Mock Environment)

## Acceptance Criteria

- `pnpm dev` starts the Next.js app on port 3002 with no errors
- `pnpm build` produces a successful production build
- `pnpm lint` and `pnpm type-check` pass with zero errors
- shadcn/ui components render correctly with "Radiant Curator" design tokens applied
- Husky pre-commit hook runs ESLint and Prettier on staged files
- Dark mode class toggle switches color scheme correctly
