# Task 12: Account Settings & Organizer Profile

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-1-core/1-01-auth-pages.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.12`

---

## Objective

Build the organizer account settings and profile pages: personal data, preferences, and danger zone (delete account).

## Deliverables

### 1. Settings page (`/settings`)

- [ ] P0 Change email address (with re-verification email sent to new address)
- [ ] P0 Change password (current password required)
- [ ] P0 Notification preferences: email digest frequency, moderation result alerts
- [ ] P0 Danger zone: "Delete account" button with confirmation modal and data-export reminder
  - Confirmation modal: type "DELETE" to confirm
  - Calls `DELETE /users/me`
  - Logs out and redirects to marketing page

### 2. Organizer profile page (`/profile`)

- [ ] P0 Display name, avatar upload (crop and upload to Cloudflare R2)
- [ ] P0 Contact email (opt-in to show on venue profile pages to end-users)
- [ ] P0 Language preference toggle (PL / EN) — calls `PATCH /users/me` with `language` field
- [ ] P1 Weekly analytics digest email opt-in (summary of past 7 days sent every Monday)

## Acceptance Criteria

- Email change sends verification to the new address; old email still works until verified
- Account deletion removes the account and logs out immediately
- Language change from settings updates all dashboard strings without page reload
