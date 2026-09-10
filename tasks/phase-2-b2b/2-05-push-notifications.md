# Task 05: Push Notifications

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-2-b2b/2-04-event-management.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.5`

---

## Objective

Build the push notification sender that allows organizers to notify followers about a new event, with rate-limit awareness and send tracking.

## Deliverables

- [ ] P0 "Notify followers" button on event details page and after publishing
- [ ] P0 Daily limit indicator: remaining push quota display (max 1/day/venue, from `GET /venues/:id/push-quota`)
- [ ] P0 Push compose view: editable notification body (max 120 characters with live counter), event title pre-filled
- [ ] P0 Confirmation modal: "You will send a notification to X followers. This is your venue's daily push notification. Continue?"
- [ ] P0 Send (`POST /notifications/push`) with loading state and success toast
- [ ] P0 If daily limit reached: disable button, show "Daily push already sent — available tomorrow" message
- [ ] P0 Send tracking display: sent count, opened count, open rate % (from `GET /notifications/:id/stats`)
- [ ] P0 Sent notifications history page (`/push/history`): last 30 notifications with stats table

## Acceptance Criteria

- Push cannot be sent a second time on the same day for the same venue
- Quota indicator reflects remaining sends correctly
- After send, stats update once delivery data is available (polling or refresh)
- History table shows all 30 most recent pushes with open rates
