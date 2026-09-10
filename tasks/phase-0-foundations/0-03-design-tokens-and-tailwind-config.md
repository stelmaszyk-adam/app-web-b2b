# Task 03: Design Tokens & Tailwind Config

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-00 (Project Scaffold)
**Reference:** `documentation/designs/DESIGN.md §2, §3, §4, §5, §6, §7, §9.1–§9.8`, `documentation/designs/ROADMAP-design-web-b2b.md §0.1`

---

## Objective

Translate the "Radiant Curator" design system specification into a fully configured `tailwind.config.ts` with semantic color tokens, typography scale, spacing, radius, elevation, and motion tokens. These tokens are the single source of truth for all component styling — no hardcoded hex values or pixel values in component code.

## Deliverables

### 1. Color tokens

Apply the full semantic color token map to `tailwind.config.ts` under `theme.extend.colors`:

**Light mode (CSS variables, defined in `globals.css`):**

- `--primary: #4900cc`, `--primary-container: ...`, `--on-primary: ...`
- `--secondary: #8935b6`, `--secondary-container: ...`, `--on-secondary: ...`
- `--tertiary: #880643`, `--tertiary-container: ...`, `--on-tertiary: ...`
- `--surface: #fcf8ff`, `--surface-container-low: ...`, `--surface-container-lowest: ...`, `--surface-container: ...`, `--surface-container-high: ...`
- `--on-surface: ...`, `--on-surface-variant: ...`
- `--error: ...`, `--error-container: ...`, `--on-error: ...`
- `--surface-tint: ...` (violet ambient glow layer)
- `--outline: ...`, `--outline-variant: ...`

**Dark mode (`:root.dark` or `[data-theme="dark"]` overrides):**

- `--primary: #6134e3` and full dark palette equivalents per `DESIGN.md §9.3`

- [x] Define all light mode CSS custom properties in `src/app/globals.css`
- [x] Define all dark mode overrides under `.dark` selector
- [x] Map Tailwind color tokens to CSS variables: `primary: 'hsl(var(--primary))'` pattern
- [ ] Verify no raw `#000000` or `#FFFFFF` usage — only `on-surface` and `surface` tokens

### 2. Typography scale

Per `DESIGN.md §3` and `§9.7`:

- [x] Add Inter font via `next/font/google` in root layout
- [ ] Define Tailwind `fontSize` scale:
  - `display-lg`: `3.5rem / -0.02em`
  - `display-md`: `2.75rem / -0.02em`
  - `headline-lg`: `2rem`
  - `headline-md`: `1.75rem`
  - `headline-sm`: `1.5rem`
  - `title-lg`: `1.25rem`
  - `title-md`: `1.125rem`
  - `title-sm`: `1rem`
  - `body-lg`: `1rem`
  - `body-md`: `0.875rem`
  - `body-sm`: `0.75rem`
  - `label-lg`: `0.875rem / +0.05em / uppercase`
  - `label-md`: `0.75rem / +0.05em / uppercase`
  - `label-sm`: `0.6875rem / +0.05em / uppercase`

### 3. Spacing scale

Per `DESIGN.md §9.4` (4px base unit):

- [ ] Extend Tailwind `spacing` scale with named tokens:
  - `space-1`: `4px`, `space-2`: `8px`, `space-3`: `12px`, `space-4`: `16px`
  - `space-5`: `20px`, `space-6`: `24px`, `space-8`: `32px`, `space-10`: `40px`
  - `space-12`: `48px`, `space-16`: `64px`, `space-20`: `80px`, `space-24`: `96px`

### 4. Border radius scale

Per `DESIGN.md §9.5`:

- [ ] Extend Tailwind `borderRadius`:
  - `radius-none`: `0px`
  - `radius-xs`: `4px`
  - `radius-sm`: `8px`
  - `radius-md`: `12px`
  - `radius-lg`: `16px`
  - `radius-xl`: `24px`
  - `radius-2xl`: `32px`
  - `radius-full`: `9999px`

### 5. Elevation (box-shadow tokens)

Per `DESIGN.md §4` and `§9.8` — tinted ambient shadows only (no standard grey shadows):

- [x] Define custom `boxShadow` tokens using `primary` color at low opacity:
  - `elevation-sm`: subtle lift for cards
  - `elevation-md`: panels and dropdowns
  - `elevation-lg`: modals and dialogs
  - `elevation-xl`: floating action elements
  - `glass-blur`: `backdrop-filter: blur(20px)` — applied via Tailwind plugin or utility class

### 6. Motion / animation tokens

Per `DESIGN.md §7.7`:

- [x] Extend `transitionDuration`:
  - `duration-fast`: `120ms`
  - `duration-normal`: `220ms`
  - `duration-slow`: `400ms`
- [x] Extend `transitionTimingFunction`:
  - `easing-standard`: `cubic-bezier(0.2, 0, 0, 1)`
  - `easing-decelerate`: `cubic-bezier(0, 0, 0.2, 1)`
  - `easing-accelerate`: `cubic-bezier(0.4, 0, 1, 1)`
  - `easing-pop`: `cubic-bezier(0.34, 1.56, 0.64, 1)`
- [x] Add `@media (prefers-reduced-motion: reduce)` global rule disabling transforms and non-opacity transitions

### 7. Glassmorphism utility

Per `DESIGN.md §2` (Glass & Gradient Rule):

- [x] Add custom Tailwind plugin or `@layer utilities` class `.glass`:
  - `background: color-mix(in srgb, var(--surface-container-lowest) 70%, transparent)`
  - `backdrop-filter: blur(20px)`
  - `-webkit-backdrop-filter: blur(20px)`

## Acceptance Criteria

- All Tailwind color tokens resolve to CSS variables (no hardcoded hex in `tailwind.config.ts`)
- Dark mode toggling via `.dark` class on `<html>` switches the full color scheme correctly
- `pnpm type-check` passes
- A simple test page with one button, card, and stat card renders correctly in both light and dark mode using only token-named classes (e.g., `bg-surface`, `text-primary`, `rounded-radius-lg`)
- No 1px borders anywhere in the token definitions — only tonal shifts and gradient-based separators
