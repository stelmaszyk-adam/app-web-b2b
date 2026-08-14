# Task 06: Dashboard Layout Shell

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-04 (Core shadcn/ui Components), 0-05 (B2B-Specific Components)
**Reference:** `documentation/ROADMAP-web-b2b.md §0.4.3`, `documentation/designs/ROADMAP-design-web-b2b.md §0.3`

---

## Objective

Build the persistent dashboard shell: sidebar navigation, top bar, and the responsive layout frame that wraps all authenticated dashboard pages. This is the structural backbone of the entire organizer dashboard.

## Deliverables

### 1. Sidebar navigation (`<Sidebar>`)

- [ ] Create `src/components/layout/sidebar.tsx`
- [ ] Fixed left, `w-[240px]` on desktop; icon-only `w-[64px]` when collapsed on tablet; hidden on mobile
- [ ] Background: `bg-surface-container-low` — tonal separation from main content area, no border
- [ ] Navigation items (with icon + label):
  - Dashboard (grid icon)
  - Events (calendar icon)
  - Venue Profile (building icon)
  - Push Notifications (bell icon)
  - Analytics (chart icon)
  - Settings / Account (gear icon)
- [ ] Active item: `bg-primary-container text-on-primary-container radius-md` left-highlighted pill
- [ ] Hover item: `bg-surface-container text-on-surface`
- [ ] Collapse/expand toggle button at bottom of sidebar (chevron icon)
- [ ] Collapsed state: show icon only, hide labels; `title` attribute on each icon for tooltip
- [ ] Collapse transition: `transition-width duration-normal easing-standard`
- [ ] Navigation uses Next.js `<Link>` — active state detected via `usePathname()`

### 2. Venue switcher (`<VenueSwitcher>`)

- [ ] Create `src/components/layout/venue-switcher.tsx`
- [ ] Positioned at the top of the sidebar, above nav items
- [ ] Shows: current venue `<Avatar>` (32px) + venue name (truncated) + chevron-down icon
- [ ] On click: opens dropdown (shadcn/ui `DropdownMenu`) listing all owned venues:
  - Each row: venue avatar (24px) + name + follower count (`text-label-sm`)
  - Active venue: checkmark indicator
  - Divider, then: "My Venues" link → `/dashboard/venues`
  - Divider, then: "Claim another venue" link → `/claim`
- [ ] Collapsed sidebar: show only the current venue avatar (no name, no chevron)
- [ ] Dropdown animation: slide-down `duration-fast easing-decelerate`

### 3. Top bar (`<TopBar>`)

- [ ] Create `src/components/layout/top-bar.tsx`
- [ ] Fixed top, full width of main content area (not overlapping sidebar)
- [ ] Background: `bg-surface` — same as page background, separated by `pb-4` spacing (no border)
- [ ] Left: page title (`text-title-lg`) + breadcrumbs (`text-label-md text-on-surface-variant`) below title
- [ ] Right: user `<Avatar>` (40px) + dropdown menu on click:
  - Account settings link
  - Divider
  - Log out action
- [ ] Mobile: hamburger menu button (three-line icon) on the left; opens `<Sheet>` for sidebar
- [ ] Breadcrumbs: built from current route path segments, formatted as human-readable labels

### 4. Mobile navigation

- [ ] Hamburger button in `<TopBar>` triggers `<Sheet side="left">` containing full `<Sidebar>` content (expanded state)
- [ ] Sheet overlay closes on navigation or backdrop tap
- [ ] Alternative: bottom navigation bar with 5 primary items for mobile (Dashboard, Events, Venue, Push, Analytics) — implement if Sheet-based sidebar feels clunky during testing

### 5. Dashboard shell layout

- [ ] Create `src/app/(dashboard)/layout.tsx` — route group layout for all authenticated dashboard pages
- [ ] Layout composition:
  ```
  <div class="flex h-screen bg-surface">
    <Sidebar />                          {/* desktop/tablet */}
    <div class="flex flex-col flex-1 overflow-hidden">
      <TopBar />
      <main class="flex-1 overflow-y-auto p-space-6">
        {children}
      </main>
    </div>
  </div>
  ```
- [ ] Responsive behavior:
  - Desktop (1024px+): `<Sidebar>` persistent at 240px; `<main>` fills remaining width
  - Tablet (768–1023px): `<Sidebar>` collapsed to 64px (icon-only); `<main>` fills remaining width
  - Mobile (<768px): `<Sidebar>` hidden; hamburger in `<TopBar>` opens Sheet
- [ ] Dashboard layout only wraps authenticated routes (redirect to `/login` if no session — see auth task 1-xx)

### 6. Auth page shell (minimal)

- [ ] Create `src/app/(auth)/layout.tsx` — minimal layout for auth pages (login, register, etc.)
- [ ] Centered card layout, `bg-surface` full-screen background, no sidebar
- [ ] Brand logo at top of card (SVG placeholder or `text-display-md text-primary "Wydarzka"`)

## Acceptance Criteria

- Dashboard shell renders correctly at all three breakpoints (desktop, tablet, mobile)
- Sidebar collapses smoothly on tablet with correct icon-only state
- Mobile hamburger opens sidebar in a Sheet overlay
- Active navigation item highlights correctly based on `usePathname()`
- `<VenueSwitcher>` dropdown lists venues and closes on selection or outside click
- `<TopBar>` user dropdown opens and displays correct menu items
- Auth layout is visually distinct — no sidebar, centered card
- `pnpm type-check` passes for all layout files
