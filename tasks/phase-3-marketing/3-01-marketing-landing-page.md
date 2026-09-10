# Task 01: Marketing Landing Page

**Phase:** 3 — Marketing (Week 8-9)
**Priority:** P1
**Dependencies:** `tasks/phase-0-foundations/0-00-project-scaffold.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §3.1, §3.2, §3.3`

---

## Objective

Build the public-facing marketing landing page at `dashboard.wydarzka.dev` (unauthenticated) to convert venue owners into registered organizers. All sections are Server Components; minimal client islands for nav scroll effect and FAQ accordion.

## Deliverables

### Routes

- [ ] P1 `app/(marketing)/layout.tsx` — marketing layout without dashboard sidebar
- [ ] P1 `app/(marketing)/page.tsx` — landing page (unauthenticated root)

### Page sections (in document order)

- [ ] P1 **Nav** — sticky; glassmorphism on scroll; links: How it works, Features, Roadmap, Comparison, Price, FAQ; CTAs: "Claim your venue" (primary) + "Log in" (ghost)
- [ ] P1 **Hero** — headline + subheadline; two CTAs (Claim + "See the panel live" → demo); trust chips: "No card", "5-minute verification", "0% commission"; animated product mockup (browser frame with floating push notification card and follower-growth chip)
- [ ] P1 **Cities strip** — 7 Polish cities with event counts; "First city" badge on Kraków
- [ ] P1 **Pain points** — 6 before/after cards (strikethrough pain vs. eventapp fix)
- [ ] P1 **How it works** — 4-step grid: Find venue (10s) → Verify (2 min) → Publish events (90s/event) → Notify followers (1× daily)
- [ ] P1 **Features grid** — three tiers: "Now" (8 features), "Next" (Q3–Q4 2026, 3 features), "Later" (Phase 5, 3 features)
- [ ] P1 **Roadmap timeline** — visual strip showing shipped vs upcoming milestones
- [ ] P1 **Comparison table** — eventapp vs Facebook Events vs Eventbrite (cost, push reach, analytics, ticket commission, setup time)
- [ ] P1 **Pricing** — free tier highlighted; future tiers shown as "Coming soon"
- [ ] P1 **FAQ** — accordion; ~8 questions on verification, pricing, multiple venues, recurring events, data ownership
- [ ] P1 **CTA banner** — full-width gradient: "Claim your venue for free — takes 5 minutes"
- [ ] P1 **Footer** — Privacy Policy, Terms of Service, Contact; language toggle PL/EN

### Implementation

- [ ] P1 `reveal` scroll-in animations via CSS `@keyframes` + IntersectionObserver
- [ ] P1 Dot-grid background ornament (CSS `radial-gradient` mask) and radial violet glow behind hero — CSS-only, no canvas
- [ ] P1 `mFloat` keyframe animation on floating dashboard cards in hero mockup
- [ ] P1 OG meta tags: title, description, image for social sharing

## Acceptance Criteria

- Landing page renders as a Server Component with no client-side JS except Nav scroll and FAQ accordion
- All 11 sections present and visually match the design references (`documentation/designs/web-b2b/`)
- `pnpm build` succeeds with no errors
- Lighthouse performance score ≥ 90 on the marketing page
