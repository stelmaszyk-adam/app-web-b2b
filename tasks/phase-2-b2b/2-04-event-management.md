# Task 04: Event Management

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-2-b2b/2-03-venue-profile-management.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.4, §2.4.0, §2.4.1, §2.4.2`

---

## Objective

Build the full event CRUD: list, create, edit, delete, draft/publish flow, and event details page with analytics summary.

## Deliverables

### 1. Event list page (`/events`)

- [ ] P0 Tabs: Upcoming / Past / Draft
- [ ] P0 Event row: name, date, status badge, category badge, views count
- [ ] P0 Quick actions per row: Edit, Delete (with confirmation), Duplicate

### 2. Event creation and edit form (`/events/new`, `/events/:id/edit`)

- [ ] P0 Fields:
  - Name (required), Date and time (required, future date enforced)
  - Duration (optional), Category (required — 12 unified categories)
  - Description (rich text, max 1000 chars with live counter)
  - Photos: upload up to 3 (reorderable, same `ImageUploadZone` from §2.3)
  - Price: Free / Paid (price amount + ticket link to eBilet/Going/own site)
  - Venue-optional: toggle "No permanent venue" → address field replaces venue
- [ ] P0 Timezone label next to time input ("CET (UTC+1)" / "CEST (UTC+2)")
- [ ] P0 Draft / Publish toggle (event not public until published)
- [ ] P0 Save as draft → `POST /events` with `status: 'draft'`
- [ ] P0 Publish → `PATCH /events/:id` with `status: 'published'`

### 3. Recurring event UI

- [ ] P1 "Recurring event" toggle in creation form
- [ ] P1 Recurrence picker: Daily / Weekly / Monthly
  - Weekly: day-of-week multi-select
  - Monthly: day-of-month picker (warning for days 29-31)
  - End condition: Never / On date / After N occurrences (max 1 year)
- [ ] P1 Preview text: "This event will repeat every Wednesday until Dec 31, 2026 (38 occurrences)"
- [ ] P1 Series management panel on event details: badge, "View all occurrences" paginated list
- [ ] P1 Edit scope dialog when editing recurring instance: This event / This and future / All events
- [ ] P1 Cancel single occurrence with optional cancellation reason
- [ ] P1 Stop/delete series with confirmation modal

### 4. Auto-save draft

- [ ] P1 Auto-save to `localStorage` every 30 seconds while editing
- [ ] P1 Draft recovery banner on page load: "Restore draft?" with preview
- [ ] P1 Clear draft on publish or explicit discard

### 5. Event details page (`/events/:id`)

- [ ] P0 Photo gallery carousel, all event fields (read-only view)
- [ ] P0 Status badge: Draft / Published / In moderation / Rejected
- [ ] P0 Quick actions: Edit, Delete (soft), Duplicate, "Notify followers" (links to push sender)
- [ ] P0 Analytics summary: views, ticket clicks, navigate clicks, push reach and open rate
- [ ] P0 Adopted events: source attribution badge ("Originally imported from [source]")
- [ ] P1 Link to public event page on Web B2C (opens new tab)
- [ ] P1 Activity timeline: created, published, push sent, moderation status changes

## Acceptance Criteria

- Creating a draft event does not appear on the public map
- Publishing immediately makes the event visible via `GET /events`
- Duplicate action pre-fills the creation form with event data
- Recurring series generates correct instances matching the recurrence rule
- Edit scope dialog correctly routes `PATCH /events/:id`, `PATCH /events/:id/series-from`, or `PATCH /events/:id/series`
