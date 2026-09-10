# Task 02: Blog Editor (Tiptap)

**Phase:** 2.5 — Blog Editor
**Priority:** P1
**Dependencies:** `tasks/phase-2-5-blog/2-5-01-blog-post-list.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.5.3`

---

## Objective

Build the full blog editor using Tiptap. Routes: `/blog/new` (create) and `/blog/:id/edit` (update). The editor shell is a Server Component; Tiptap itself is a Client Component island.

## Deliverables

### Left panel — editor

- [ ] P1 Title input (large, `title_lg` style; live character counter max 300)
- [ ] P1 Excerpt textarea (auto-resize, max 300 chars; label: "Short summary — used as OG description")
- [ ] P1 Tiptap editor with glassmorphism toolbar (78% opacity `surface_container_lowest` + `backdrop-filter: blur(16px) saturate(180%)`):
  - StarterKit: Bold, Italic, H2, H3, bullet list, ordered list, blockquote, undo/redo
  - Image extension: upload via `POST /blog/:id/photos` (R2 presigned URL) → insert as Tiptap image node; wrapped in `<figure>` with editable `<figcaption>`
  - Link extension: sanitized; `rel="noopener noreferrer"` enforced; URL popover with https:// validation
  - YouTube embed: paste URL → auto-converts; supports `youtube.com/watch?v=`, `youtu.be/`, `shorts/` formats
  - EventCard (custom Tiptap node): "Embed event" button → `EmbedEventModal` (shows organizer's events with search + tabs) → insert as Card block or Inline text
- [ ] P1 Word count + reading time bar below editor (live word count, `⌈words/200⌉ min` estimate)

### Right panel — sidebar (sticky, 25% width)

- [ ] P1 Category select: City Guide / Event Roundup / Venue Spotlight / Organizer Story / Tips & Tricks / News / Other
- [ ] P1 Venue association dropdown (`GET /venues/mine`); optional
- [ ] P1 Related events multi-select (`GET /events?venue_id=xxx`); optional
- [ ] P1 Featured image: same `ImageUploadZone` as venue/event photos (§2.3.1); stored as `featured_image_url`
- [ ] P1 Locale toggle: PL / EN
- [ ] P1 Action buttons: "Save draft", "Preview" (right drawer with read-only Tiptap render), "Submit for review"

## Acceptance Criteria

- Tiptap editor is a Client Component; route shell is Server Component
- Images upload to R2 and appear in the editor as inline nodes
- YouTube paste auto-converts to embedded iframe
- EventCard embed inserts as a non-editable block with correct event data
- Preview drawer renders Tiptap content as it appears on the B2C reading page
