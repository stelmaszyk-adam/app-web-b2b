# Task 10: Terms of Service Acceptance

**Phase:** 1 — Core
**Priority:** P0
**Dependencies:** `tasks/phase-1-core/1-01-auth-pages.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §1.10`

---

## Objective

Implement the full ToS acceptance flow for organizer registration and re-consent when the ToS version changes.

## Deliverables

- [ ] P0 Required ToS checkbox on organizer registration page with link to Privacy Policy and Terms of Service
- [ ] P0 Send `tos_accepted: true` + current ToS version in registration API call
- [ ] P0 Re-consent modal shown when backend returns `TOS_ACCEPTANCE_REQUIRED`:
  - Display summary of ToS changes (or link to full text)
  - "I accept" button calls `POST /auth/tos/accept`
  - Block dashboard access until accepted (no dismiss)
- [ ] P0 ToS and Privacy Policy links in dashboard footer and in account settings page

## Acceptance Criteria

- Cannot register without checking the ToS checkbox
- Re-consent modal appears on next login after ToS version bump (simulate by changing version in `.env`)
- Dashboard is fully blocked until re-consent is given
