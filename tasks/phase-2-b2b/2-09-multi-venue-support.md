# Task 09: Multi-Venue Organizer Support

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-2-b2b/2-01-venue-claim-flow.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.9`

---

## Objective

Support organizers who manage multiple venues. All dashboard views must be scoped to the currently selected venue, with an easy switcher in the navigation.

## Deliverables

- [ ] P0 **Venue switcher** in dashboard sidebar/navigation header:
  - Dropdown list of all venues owned by the current organizer (`GET /venues/mine`)
  - Default: most recently claimed venue
  - On switch: all dashboard views reload scoped to the new venue
- [ ] P0 **"My Venues" list page** (`/venues`):
  - Each venue: name, follower count, upcoming events count, quick-switch button
  - "Add another venue" CTA → venue claim flow (§2.1)
- [ ] P0 **Aggregate overview** on dashboard home:
  - Combined follower count across all venues
  - Combined upcoming event count
  - Per-venue breakdown table below aggregate totals

## Acceptance Criteria

- Claiming a second venue makes it appear in the venue switcher
- Switching venues updates event list, analytics, and push history to the selected venue's data
- "My Venues" aggregate totals match the sum of per-venue stats
