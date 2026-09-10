# Task 06: Analytics Dashboard

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-2-b2b/2-04-event-management.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.6`

---

## Objective

Build the analytics overview for organizers: follower trends, event performance, and CTA click tracking.

## Deliverables

### 1. Dashboard home overview

- [ ] P0 Follower count with trend chip: "+X this week vs previous week"
- [ ] P0 Total event views (last 30 days)
- [ ] P0 "Buy tickets" clicks (last 30 days)
- [ ] P0 "Navigate" clicks (last 30 days)

### 2. Per-event analytics

- [ ] P0 Views, ticket link clicks, navigate clicks per event (inline on event details page §2.4.1)
- [ ] P0 Push reach and open rate per event (if push was sent for this event)

### 3. Charts (P1)

- [ ] P1 Line chart: followers over time (last 12 weeks) — use Recharts
- [ ] P1 Comparison bar: "Your event views vs category average in your city" (anonymous benchmark data from `GET /analytics/benchmark`)

## Acceptance Criteria

- Overview stats match `GET /analytics/venue/:id/summary`
- Charts render correctly with real data and show a loading skeleton while fetching
- Per-event analytics visible on event details page
