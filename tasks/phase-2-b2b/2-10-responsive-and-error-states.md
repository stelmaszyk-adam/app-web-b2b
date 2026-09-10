# Task 10: Responsive Design & Error States

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-0-foundations/0-06-dashboard-layout-shell.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.10`

---

## Objective

Ensure the dashboard is responsive at three breakpoints and has complete error, empty, and loading states across all pages.

## Deliverables

### 1. Responsive layout

- [ ] P0 Desktop (1024px+): sidebar navigation + main content area (primary target)
- [ ] P0 Tablet (768–1023px): collapsible sidebar, full-width content
- [ ] P0 Mobile (<768px): bottom navigation or hamburger menu, stacked layout — functional but not pixel-perfect

### 2. Error states

- [ ] P0 404 page: "Page not found" with link to dashboard home
- [ ] P0 API error states: inline error messages with retry button on failed data loads
- [ ] P0 Session expired state: redirect to `/login` with "Your session has expired" toast

### 3. Empty states

- [ ] P0 No events: "No events yet — create your first event" with CTA
- [ ] P0 No followers: "No followers yet"
- [ ] P0 No analytics data: "No analytics data yet — publish your first event"
- [ ] P0 Empty moderation queue (for adopted events review): "All events reviewed"

### 4. Loading states

- [ ] P0 Skeleton loaders on dashboard cards, event lists, analytics charts
- [ ] P0 Skeleton for venue profile editor while data loads
- [ ] P0 Spinner on form submit buttons (prevent double-submit)

## Acceptance Criteria

- Sidebar collapses on tablet (768px) without layout break
- All error states have retry buttons that re-trigger the failed request
- Skeleton loaders match the shape of the content they replace
