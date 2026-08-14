# Task 08: Accessibility Foundations

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-03 (Design Tokens & Tailwind Config), 0-04 (Core shadcn/ui Components)
**Reference:** `documentation/ROADMAP-web-b2b.md §0.4.5`, `documentation/designs/ROADMAP-design-web-b2b.md §7.2`

---

## Objective

Establish WCAG 2.1 AA compliance as a baseline for the entire B2B dashboard. shadcn/ui (built on Radix UI) provides accessible primitives out of the box — the goal is to preserve that baseline, add missing requirements, and establish conventions that all future feature work must follow.

## Deliverables

### 1. Color contrast verification

- [ ] Run contrast checks on all semantic token pairs against WCAG AA thresholds:
  - Normal text: 4.5:1 minimum (`text-on-surface` on `bg-surface`, etc.)
  - Large text and UI components: 3:1 minimum (buttons, icons, badges)
- [ ] Check pairs: `primary` on `surface`, `on-primary` on `primary`, `on-surface` on `surface-container-low`, `error` on `surface`, `on-primary-container` on `primary-container`
- [ ] Dark mode: repeat all checks for dark palette tokens
- [ ] Document any failing pairs and adjust token values in `globals.css` to pass
- [ ] Tools: use `@radix-ui/colors` or manual calculation; record results in a comment in `globals.css`

### 2. Focus indicators

- [ ] Verify all interactive shadcn/ui components render `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`
- [ ] Ensure focus rings are visible on both light (`bg-surface`) and dark (`bg-surface` dark) backgrounds
- [ ] Do NOT suppress focus outlines with `outline: none` without a visible alternative
- [ ] Test keyboard tab order through: sidebar nav → top bar → main content area → forms

### 3. Skip-to-content link

- [ ] Add `<a href="#main-content">` skip link as the first focusable element in each layout:
  - Visually hidden until focused: `sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50`
  - Styled as a primary button when visible
- [ ] Add `id="main-content"` to the `<main>` element in the dashboard shell

### 4. Form accessibility conventions

- [ ] Establish the pattern for all form inputs (to be used consistently in Phase 1+):
  - Every `<Input>` has an associated `<label>` linked via `htmlFor` / `id`
  - Every input with an error has `aria-describedby` pointing to the error message element
  - Every input with helper text has `aria-describedby` pointing to the helper element
  - Error and helper elements have stable `id` attributes (e.g., `${fieldName}-error`, `${fieldName}-helper`)
- [ ] Verify shadcn/ui `Form` component (react-hook-form integration) correctly applies `aria-describedby` and `aria-invalid`
- [ ] Create `src/lib/form-utils.ts` — helpers for generating stable field IDs

### 5. Keyboard navigation conventions

- [ ] Confirm all shadcn/ui components (Dialog, DropdownMenu, Select, Tabs, etc.) trap/release focus correctly:
  - Dialog: focus trapped inside while open; returns to trigger on close
  - DropdownMenu: Arrow keys navigate items; Escape closes; Tab closes
  - Select: keyboard opens dropdown, arrow keys select
- [ ] Document: no `onClick`-only handlers on non-button/non-link elements anywhere in the codebase (use `<button>` or `role="button"` with `onKeyDown`)

### 6. Touch targets

- [ ] Add global Tailwind safelist or ESLint rule to catch interactive elements below 44×44px:
  - All `<button>`, `<a>`, icon buttons must have `min-h-[44px] min-w-[44px]` or equivalent padding
  - Exception: inline text links within paragraphs

### 7. Reduced motion support

- [ ] Add to `globals.css`:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
  ```
- [ ] Verify sidebar collapse, toast slide-in, and modal entrance all respect reduced motion

### 8. Image alt text conventions

- [ ] Establish convention (document in a brief comment in the shared `<EventImage>` and `<VenueImage>` wrapper components, to be created in Phase 1):
  - Content images: `alt={event.name}` or `alt={venue.name}`
  - Decorative images: `alt=""`
  - Avatar fallbacks: `alt={venue.name}` (initial letter rendered, but alt describes the entity)

## Acceptance Criteria

- All semantic token color pairs pass WCAG AA contrast ratios (documented with tool output)
- Keyboard tab through the dashboard shell reaches all interactive elements in logical order
- Focus rings are visible and correct color on all interactive components
- Skip-to-content link appears on first Tab press from any dashboard page
- `pnpm build` completes without any axe-core or accessibility-related warnings (if eslint-plugin-jsx-a11y is configured)
- Reduced motion CSS rule is present in `globals.css` and verified in browser devtools
