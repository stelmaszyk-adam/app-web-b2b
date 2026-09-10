# Task 02: Organizer Onboarding

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-2-b2b/2-01-venue-claim-flow.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.2`

---

## Objective

Build the onboarding checklist that guides a new organizer through the key setup steps after claiming their venue.

## Deliverables

- [ ] P0 Onboarding checklist widget on dashboard home with progress bar (0/5 → 5/5)
- [ ] P0 Checklist steps — each step shows completion status and is a navigation link:
  - Add venue photo → opens venue profile editor (§2.3) photo section
  - Complete description → opens venue profile editor description field
  - Add opening hours → opens venue profile editor hours section
  - Add first event → opens event creation form (§2.4)
  - Send push to followers → opens push sender (§2.5)
- [ ] P0 Completed steps persist via `GET /venues/:id/onboarding-status` (backend tracks completion)
- [ ] P0 Hide checklist widget once all 5 steps are completed
- [ ] P0 "Dismiss" option (stores dismissal in `localStorage`, respects user who doesn't need guidance)

## Acceptance Criteria

- New organizer sees checklist immediately after first claim
- Each step link opens the correct dashboard section
- Completing a step (e.g., uploading a photo via §2.3) marks it done in the checklist
- Checklist is hidden for organizers who've completed all steps
