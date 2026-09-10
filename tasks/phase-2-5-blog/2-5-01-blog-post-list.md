# Task 01: Blog Post List

**Phase:** 2.5 — Blog Editor
**Priority:** P1
**Dependencies:** `tasks/phase-2-b2b/2-04-event-management.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.5.2`

---

## Objective

Build the organizer blog post list page (`/blog`): a filterable DataTable of all the organizer's articles with status badges and actions.

## Deliverables

- [ ] P1 `useGetBlogMe()` TanStack Query hook (orval-generated) — `GET /blog/me`
- [ ] P1 shadcn/ui DataTable columns:
  - Thumbnail + Title (with language badge PL/EN, secondary line with view count or excerpt status)
  - Status badge (`draft`, `pending_review`, `published`, `rejected`)
  - Category
  - Date
  - Actions: Edit (navigate to editor), Delete (disabled while `pending_review`)
- [ ] P1 Filter tabs (pill style): All / Drafts / In review / Published / Rejected — each with count badge
- [ ] P1 Search input — live filter by title within the current tab
- [ ] P1 Rejection accordion: clicking `Rejected` badge expands inline panel with rejection reason, reviewer + timestamp, "Edit article" CTA, and "Reply to editorial team" secondary button
- [ ] P1 Empty state: "You haven't written any articles yet — Start writing" (CTA to `/blog/new`) with category idea chips (City Guide, Event Roundup, Venue Spotlight)

## Acceptance Criteria

- All 5 status tabs filter correctly and show accurate counts
- Rejection accordion expands and collapses without layout shift
- Deleting a published post calls `DELETE /blog/:id` and removes the row
- Delete is disabled (with tooltip) while post is `pending_review`
