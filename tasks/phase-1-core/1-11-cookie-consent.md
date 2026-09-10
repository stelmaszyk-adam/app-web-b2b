# Task 11: Cookie Consent

**Phase:** 1 — Core
**Priority:** P0
**Dependencies:** `tasks/phase-1-core/1-12-error-monitoring.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §1.11`

---

## Objective

Add a GDPR-compliant cookie consent banner to the dashboard. PostHog must not initialize until the organizer grants analytics consent.

## Deliverables

- [ ] P0 Cookie consent banner on first visit (before any tracking fires):
  - Options: Accept all / Reject all / Manage preferences
  - Categories: Essential (always on), Analytics (PostHog)
  - Persist consent choice in `localStorage`
- [ ] P0 PostHog consent management:
  - Do NOT initialize PostHog until analytics consent granted
  - If rejected: no PostHog scripts loaded, no events tracked
  - On accept: initialize PostHog and begin tracking
- [ ] P0 "Manage cookie preferences" link in dashboard footer (re-opens consent modal)
- [ ] P0 On re-open: show current preference state; toggling and saving updates localStorage

## Acceptance Criteria

- Network tab shows no PostHog requests before consent is given
- Rejecting analytics: no PostHog events fired for the session
- Accepting: PostHog initializes and `dashboard_view` event is sent on first navigation
- Preference persists across page reloads
