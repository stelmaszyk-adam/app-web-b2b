# Task 12: Error Monitoring & Analytics Integration

**Phase:** 1 — Core
**Priority:** P0
**Dependencies:** `tasks/phase-0-foundations/0-00-project-scaffold.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §1.12`

---

## Objective

Wire up Sentry for error tracking and PostHog for product analytics. Both must be initialized respecting the cookie consent system (task 1-11).

## Deliverables

### 1. Sentry (`@sentry/nextjs`)

- [ ] P0 Install and configure `@sentry/nextjs` (wizard: `npx @sentry/wizard -i nextjs`)
- [ ] P0 Capture client-side and server-side errors
- [ ] P0 Source maps upload during CI build for readable stack traces
- [ ] P0 Attach `correlationId` from API response headers to error reports
- [ ] P0 Set `environment` tag: `development` / `staging` / `production` from `NEXT_PUBLIC_SENTRY_ENV`

### 2. PostHog (`posthog-js`)

- [ ] P0 Install `posthog-js`
- [ ] P0 Initialize PostHog only after analytics consent granted (see task 1-11)
- [ ] P0 Track key events:
  - `dashboard_view` (on route change)
  - `event_created`, `event_published`, `event_deleted`
  - `push_sent`
  - `venue_claimed`
  - `venue_profile_edited`
  - `analytics_viewed`
- [ ] P0 Identify organizer on login (`posthog.identify(userId)`), reset on logout

## Acceptance Criteria

- Sentry receives a test error (`throw new Error('Sentry test')`) in all environments
- PostHog events appear in dashboard only after analytics consent is given
- `correlationId` appears on Sentry error breadcrumbs
