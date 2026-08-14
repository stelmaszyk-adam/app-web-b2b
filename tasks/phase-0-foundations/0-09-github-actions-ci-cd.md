# Task 09: GitHub Actions CI/CD

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-00 (Project Scaffold)
**Reference:** `documentation/ARCHITECTURE.md §5.3`, `documentation/ROADMAP.md`

---

## Objective

Set up a minimal but complete CI/CD pipeline with GitHub Actions. Every pull request must pass lint, type-check, and build checks before merging. This establishes the quality gate for all future feature work on the B2B dashboard.

## Deliverables

### 1. CI workflow — Pull Request checks

- [ ] Create `.github/workflows/ci.yml`
- [ ] Trigger: `on: pull_request` targeting `main` and `develop` branches
- [ ] Steps:
  1. `actions/checkout@v4`
  2. `pnpm/action-setup@v4` with version from `package.json`
  3. `actions/setup-node@v4` with Node version from `.nvmrc` or `package.json engines`
  4. `pnpm install --frozen-lockfile`
  5. `pnpm lint` — fail fast on ESLint errors
  6. `pnpm type-check` — fail on TypeScript errors
  7. `pnpm build` — verify production build succeeds

### 2. Node version pinning

- [ ] Add `.nvmrc` with the pinned Node LTS version (e.g., `20.19.0`)
- [ ] Add `engines` field in `package.json`: `"node": ">=20.0.0"`
- [ ] Ensure the same Node version is used in CI via `actions/setup-node` `node-version-file: '.nvmrc'`

### 3. pnpm cache

- [ ] Configure pnpm store caching in the CI workflow:
  ```yaml
  - uses: actions/setup-node@v4
    with:
      node-version-file: '.nvmrc'
      cache: 'pnpm'
  ```
- [ ] This prevents re-downloading packages on every run

### 4. Branch protection rules (documentation only)

- [ ] Document in `README.md` the required GitHub repository settings:
  - Require PR reviews before merging (1 reviewer)
  - Require status checks to pass: `CI / lint`, `CI / type-check`, `CI / build`
  - Require branches to be up to date before merging
  - Delete branch on merge (trunk-based development)

### 5. CD workflow — Deploy preview (optional P1)

- [ ] If Vercel or similar is the deployment target, document the integration in `README.md`
- [ ] Vercel GitHub integration auto-deploys preview URLs per PR — no additional workflow needed
- [ ] Production deploy: merge to `main` triggers automatic Vercel production deployment

## Acceptance Criteria

- `.github/workflows/ci.yml` exists and runs on every PR to `main` / `develop`
- All three checks (lint, type-check, build) run in sequence and block merge on failure
- pnpm dependency caching is configured (subsequent runs complete faster)
- `.nvmrc` is present and matches the Node version used in CI
- `pnpm lint` failing (introduce a deliberate error) correctly fails the CI run
