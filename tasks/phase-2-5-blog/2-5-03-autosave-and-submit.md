# Task 03: Auto-Save, Submit Flow & MSW Mocks

**Phase:** 2.5 — Blog Editor
**Priority:** P1
**Dependencies:** `tasks/phase-2-5-blog/2-5-02-blog-editor.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.5.4, §2.5.5, §2.5.6, §2.5.7, §2.5.8`

---

## Objective

Complete the blog feature: auto-save, submit flow, sidebar navigation entry, MSW mock handlers, and API codegen run.

## Deliverables

### Auto-save

- [ ] P1 Auto-save to `localStorage` every 30 seconds while editor is open (key: `blog-draft-{id}`)
- [ ] P1 Draft recovery banner on page load: "You have unsaved changes — Restore?" with preview
- [ ] P1 Clear draft on successful `POST /blog/:id/submit` or "Discard changes" click

### Submit flow

- [ ] P1 "Submit for review" calls `POST /blog/:id/submit` → status `pending_review`
- [ ] P1 Invalidate `useGetBlogMe()` cache on submit
- [ ] P1 Redirect to `/blog` list page with toast: "Your article has been submitted for review. You'll receive an email when approved."

### Sidebar navigation entry

- [ ] P1 Add "Blog" entry in organizer dashboard sidebar (between Events and Analytics)
  - Icon: `Pencil` (Lucide)
  - Sub-items: "My Articles" → `/blog`, "New Article" → `/blog/new`
  - Badge: count of `pending_review` posts from `useGetBlogMe()`

### MSW mock handlers

- [ ] P1 `GET /blog/me` → 5 seeded posts (mix of draft, pending, published, rejected)
- [ ] P1 `POST /blog` → 201 with created draft
- [ ] P1 `PATCH /blog/:id` → 200 with updated post
- [ ] P1 `POST /blog/:id/submit` → 200 with `status: 'pending_review'`
- [ ] P1 `POST /blog/:id/photos` → 201 with presigned URL object

### API codegen

- [ ] P1 After backend blog endpoints are implemented: run `pnpm api:generate` to regenerate orval hooks in `src/api/generated/`
- [ ] P1 Confirm zero TypeScript errors before building blog UI

## Acceptance Criteria

- Draft persists after accidental browser close; restore banner appears on re-open
- Submit redirects to list page and shows `pending_review` badge on the post
- Blog sidebar entry shows correct pending review count
- MSW mock mode (`pnpm dev:mock`) works for all blog routes without a live backend
