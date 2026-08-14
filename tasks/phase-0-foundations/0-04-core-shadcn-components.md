# Task 04: Core shadcn/ui Components

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-03 (Design Tokens & Tailwind Config)
**Reference:** `documentation/ROADMAP-web-b2b.md §0.4.3`, `documentation/designs/DESIGN.md §9.9`, `documentation/designs/ROADMAP-design-web-b2b.md §0.2`

---

## Objective

Install and theme all shadcn/ui primitives required by the B2B dashboard. Every component must use design tokens (no hardcoded values), follow the "No-Line" rule, and meet WCAG 2.1 AA accessibility requirements. These components form the shared UI layer for all B2B screens.

## Deliverables

### 1. Buttons

Install and customize `shadcn/ui` Button with the following variants:

- [ ] **Primary** — gradient fill (`primary` → `primary-container`), `radius-full`, min-height 48px
  - States: default, hover (brightness +10%), pressed (brightness -5%), disabled (opacity 40%), focused (2px ring)
- [ ] **Secondary (Glass)** — `.glass` utility class background, `border-outline-variant` (ghost border only), no solid fill
  - States: default, hover, pressed, disabled, focused
- [ ] **Tertiary** — transparent background, `text-primary` only, no border or fill
  - States: default, hover (underline or bg tint), pressed, disabled, focused
- [ ] **Destructive** — `bg-error`, `text-on-error`
  - States: default, hover, pressed, disabled, focused
- [ ] **Icon button** — `radius-full`, square aspect ratio, for inline edit/delete/duplicate actions
- [ ] All buttons: touch target minimum 44×44px (`min-h-[44px] min-w-[44px]`)

### 2. Form inputs

- [ ] **Text input** (`Input`) — `bg-surface-container-low`, label above field, helper text below, no 1px border (use `outline-outline-variant` ghost border on focus only)
  - States: default, focused (ghost border `outline-primary`), error (`border-error`, error message below), disabled
- [ ] **Textarea** — same styling as Text input, `resize-y`, character counter in bottom-right corner
- [ ] **Select / Dropdown** (`Select`) — trigger uses same styling as Text input; dropdown panel uses `bg-surface-container elevation-md`; option hover: `bg-surface-container-high`
- [ ] **Checkbox** (`Checkbox`) — `bg-primary` when checked, `radius-xs`, 20×20px, with adjacent label
  - States: unchecked, checked, indeterminate (dash), disabled
- [ ] **Radio** (`RadioGroup` + `RadioGroupItem`) — circle indicator, `text-primary` when selected
  - States: unselected, selected, disabled
- [ ] **Toggle / Switch** (`Switch`) — track uses `bg-surface-container-high` (off) / `bg-primary` (on), thumb is `text-on-primary`
- [ ] **Form error message** — `text-error text-body-sm`, linked to input via `aria-describedby`
- [ ] Wrap all inputs in shadcn/ui `Form` with `react-hook-form` + `zod` integration

### 3. Data display

- [ ] **Table** (`Table`) — header: `bg-surface-container-low text-on-surface-variant`; rows: hover `bg-surface-container`; no row borders (tonal alternation or hover highlight only); sortable column headers with sort direction indicator
- [ ] **Badge** — pill shape `radius-full`, size `label-sm`, variants:
  - `Draft` — `bg-surface-container text-on-surface-variant`
  - `Published` — `bg-primary-container text-on-primary-container`
  - `In Moderation` — `bg-tertiary-container text-on-tertiary-container`
  - `Rejected` — `bg-error-container text-on-error-container`
  - `Cancelled` — `bg-surface-container text-on-surface-variant` (strikethrough)
- [ ] **Avatar** (`Avatar`) — circular `radius-full`, venue photo with fallback initial letter, sizes: sm (32px), md (40px), lg (56px)
- [ ] **Progress bar** — `bg-surface-container-high` track, `bg-primary` fill, `radius-full`, for onboarding checklist

### 4. Feedback components

- [ ] **Toast / Sonner** (`Toaster`) — slide in from top-right, `duration-normal easing-decelerate`; auto-dismiss after 5s; close button; variants: success (`primary-container`), error (`error-container`), info (`secondary-container`)
- [ ] **Dialog / Modal** (`Dialog`) — `bg-surface elevation-lg radius-lg`; backdrop `bg-on-surface/40 backdrop-blur-sm`; entrance: fade + scale up `duration-normal easing-decelerate`; variants:
  - Standard
  - Destructive (confirm button is `variant="destructive"`)
- [ ] **Skeleton loaders** (`Skeleton`) — `bg-surface-container-high`, pulse animation (`animate-pulse`), variants:
  - Card skeleton (full card placeholder)
  - Table row skeleton (repeated row placeholders)
  - Stat card skeleton
  - Chart placeholder

### 5. Navigation & overlay primitives

- [ ] **Tabs** (`Tabs`) — underline indicator style (no filled background tab), `text-primary` for active tab; for event list (Upcoming / Past / Draft)
- [ ] **Dropdown Menu** (`DropdownMenu`) — `bg-surface-container elevation-md radius-md`; item hover: `bg-surface-container-high`; for top bar user menu and action menus
- [ ] **Sheet** (`Sheet`) — slide-over panel from left (sidebar on mobile) or right; used for mobile navigation fallback

### 6. Accessibility requirements

- [ ] All components: `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`
- [ ] All interactive elements: keyboard navigable (no `tabIndex` hacks)
- [ ] All inputs: `aria-describedby` linking to error message and helper text elements
- [ ] All icon-only buttons: `aria-label` attribute required
- [ ] All checkboxes and radios: associated `<label>` elements

## Acceptance Criteria

- All listed components are installed via `shadcn/ui add <component>` and themed with design tokens
- No hardcoded hex values in component source — only Tailwind token classes
- All button variants render correctly in both light and dark mode
- All form inputs show correct focus ring (2px `primary` color)
- Error states display inline error message linked via `aria-describedby`
- Badge variants render with correct colors for all 5 event statuses
- Modal entrance animation works; backdrop closes modal on click
- `pnpm type-check` passes after all component additions
