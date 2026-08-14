# Task 05: B2B-Specific Components

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-04 (Core shadcn/ui Components)
**Reference:** `documentation/ROADMAP-web-b2b.md §0.4.3`, `documentation/designs/ROADMAP-design-web-b2b.md §0.2 (Cards), §0.3`

---

## Objective

Build the B2B-specific components that are unique to the organizer dashboard and not covered by generic shadcn/ui primitives. These include domain-specific cards, the stat card with trend indicators, chart wrapper, and all card types used across the dashboard.

## Deliverables

### 1. Stat card (`<StatCard>`)

- [ ] Create `src/components/dashboard/stat-card.tsx`
- [ ] Props: `label: string`, `value: number | string`, `trend?: { direction: 'up' | 'down' | 'neutral'; percentage: number; label: string }`, `isLoading?: boolean`
- [ ] Layout: large value (`text-display-md`) + label (`text-label-md`) + optional trend row (arrow icon + percentage in `text-body-sm`)
- [ ] Trend colors: up → `text-primary`, down → `text-error`, neutral → `text-on-surface-variant`
- [ ] `isLoading` renders the skeleton variant (pulsing rectangles matching card layout)
- [ ] Background: `bg-surface-container-low radius-lg` — no border

### 2. Event list card (`<EventListCard>`)

- [ ] Create `src/components/events/event-list-card.tsx`
- [ ] Props: `event: EventSummary`, `onEdit: () => void`, `onDelete: () => void`, `onDuplicate: () => void`
- [ ] Horizontal layout: 80×80px thumbnail (`radius-md`) + content column + actions column
- [ ] Content: event title (`text-title-md`), date + time (`text-label-md text-on-surface-variant`), status `<Badge>`
- [ ] Actions: icon buttons for Edit (pencil), Delete (trash), Duplicate (copy) — visible on hover or always on mobile
- [ ] Adopted event variant: small "Imported from [source]" label below title (`text-label-sm text-on-surface-variant`)
- [ ] Hover state: `bg-surface-container` background transition

### 3. Venue card (`<VenueCard>`)

- [ ] Create `src/components/venues/venue-card.tsx`
- [ ] Props: `venue: VenueSummary`, `onSelect: () => void`
- [ ] Layout: venue photo (16:9 aspect ratio, `radius-lg`) + info below
- [ ] Info: venue name (`text-title-md`), follower count + upcoming event count (`text-label-md text-on-surface-variant`), "Switch to venue" link
- [ ] Hover state: slight scale-up on image (`scale-[1.02] transition-transform duration-fast`)

### 4. Notification history card (`<NotificationHistoryCard>`)

- [ ] Create `src/components/push/notification-history-card.tsx`
- [ ] Props: `notification: SentNotification`
- [ ] Layout: push content preview (truncated to 2 lines) + sent date + reach stats row
- [ ] Reach stats: "Sent: X" + "Opened: Y (Z%)" in `text-label-md`
- [ ] Background: `bg-surface-container-low radius-md`

### 5. Chart wrapper (`<ChartWrapper>`)

- [ ] Install `recharts` (runtime dependency)
- [ ] Create `src/components/analytics/chart-wrapper.tsx`
- [ ] Props: `title: string`, `children: React.ReactNode`, `isLoading?: boolean`, `isEmpty?: boolean`
- [ ] Wraps Recharts chart children in a consistent `bg-surface-container-low radius-lg` container with title
- [ ] `isLoading`: renders skeleton placeholder (grey rectangle matching chart height)
- [ ] `isEmpty`: renders empty state message ("Analytics will appear after your first event is published")
- [ ] All Recharts color props must use CSS variable values (not hardcoded hex) via `getComputedStyle`

### 6. Empty state (`<EmptyState>`)

- [ ] Create `src/components/ui/empty-state.tsx`
- [ ] Props: `icon: React.ReactNode`, `title: string`, `description: string`, `action?: { label: string; onClick: () => void }`
- [ ] Layout: icon (48px) centered + title (`text-headline-sm`) + description (`text-body-md text-on-surface-variant`) + optional primary CTA button
- [ ] Variants (by prop or specific named exports):
  - No events — "Create your first event"
  - No followers — "Share your venue to attract followers"
  - No analytics data — "Analytics will appear after your first event is published"
  - No push notifications — "Send your first notification after publishing an event"

### 7. Push content preview (`<PushPreview>`)

- [ ] Create `src/components/push/push-preview.tsx`
- [ ] Props: `content: string`, `venueName: string`, `venueAvatar?: string`
- [ ] Renders a mock device notification frame (phone screenshot silhouette) with the notification content rendered inside
- [ ] Updates live as `content` prop changes
- [ ] Content truncated at 120 chars (matches backend limit)

### 8. Daily limit indicator (`<DailyLimitIndicator>`)

- [ ] Create `src/components/push/daily-limit-indicator.tsx`
- [ ] Props: `used: number`, `total: number` (MVP: `total = 1`)
- [ ] States:
  - Available: "1 of 1 daily push remaining" with `text-primary`
  - Exhausted: "Daily push already used today" with `text-error`, disables the Send button upstream

## Acceptance Criteria

- All components render in isolation with mock props (no API calls needed)
- `<StatCard>` shows skeleton correctly when `isLoading={true}`
- `<EventListCard>` renders all three action icon buttons with `aria-label` attributes
- `<ChartWrapper>` renders empty state message when `isEmpty={true}`
- `<EmptyState>` renders CTA button when `action` prop is provided
- `<PushPreview>` updates live as the `content` prop changes
- `<DailyLimitIndicator>` shows exhausted state correctly with `used={1} total={1}`
- `pnpm type-check` passes for all new component files
