# Task 01: E2E Tests

**Phase:** 4 — Testing & Launch
**Priority:** P0
**Dependencies:** All phase-2 tasks complete
**Reference:** `documentation/ROADMAP-web-b2b.md §4.1`

---

## Objective

Write end-to-end tests covering the critical organizer flows before launch. Use Playwright (already installed as part of the project).

## Deliverables

- [ ] P0 E2E: claim venue → add event → push to followers (full happy path, no mocks)
- [ ] P0 E2E: organizer registration → login → venue claim → onboarding checklist completion
- [ ] P0 E2E: event CRUD — create draft → publish → edit → delete
- [ ] P0 E2E: photo upload → reorder (drag) → delete (venue and event photos)
- [ ] P1 E2E: recurring event creation → edit single instance → cancel occurrence → delete series
- [ ] P1 Cross-browser: Chrome, Safari, Firefox (desktop) — run Playwright with all three browser engines
- [ ] P1 Accessibility audit: keyboard navigation through dashboard forms and modals (axe-playwright)

## Acceptance Criteria

- All P0 tests pass in CI against staging environment
- No flaky tests (retry logic allowed, but root cause must be fixed)
- `pnpm test:e2e` exits 0
