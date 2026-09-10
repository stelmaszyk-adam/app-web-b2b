# Task 03: Venue Profile Management

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-2-b2b/2-01-venue-claim-flow.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.3, §2.3.1`

---

## Objective

Build the venue profile editor and photo gallery management. Organizers must be able to fully control how their venue appears to end-users.

## Deliverables

### 1. Venue profile editor (`/venue/profile`)

- [ ] P0 Edit form:
  - Name, description (max 500 characters with live counter)
  - Venue category
  - Address (edit if incorrect from aggregated data — triggers re-geocoding)
  - Website URL, Facebook/Instagram profile links
- [ ] P0 Opening hours editor: per-day-of-week time range picker (open/closed toggle per day)
- [ ] P0 Temporary closures: date range picker + optional reason text; displayed on venue profile
- [ ] P0 Holiday hours / special hours: override regular hours for specific calendar dates
- [ ] P0 Variable closing time: "Open until late" toggle (marks close time as approximate)
- [ ] P0 Profile preview mode: render how the venue profile appears to end-users

### 2. Photo gallery management

- [ ] P0 Drag-and-drop image upload zone (click-to-browse fallback):
  - Accept JPEG, PNG, WebP; max 10 MB per file
  - Per-file upload progress indicator
  - Thumbnail preview after upload completes
  - File type and size validation with clear error messages
- [ ] P0 Gallery grid: up to 8 photos, draggable for reorder (`PATCH /venues/:id/photos/reorder`)
- [ ] P0 Delete individual photo with confirmation dialog
- [ ] P0 Visual indicator for main photo (position 0 = cover image)
- [ ] P1 Upload error states:
  - Network failure: retry button per failed upload
  - Quota exceeded: show current usage vs limit
  - Moderation flagged: "Photo under review" indicator

### 3. Save and feedback

- [ ] P0 Save changes button with loading state and success toast
- [ ] P0 Optimistic updates for photo reorder (instant UI, revert on API error)
- [ ] P0 Unsaved changes warning on navigation away (standard browser `beforeunload`)

## Acceptance Criteria

- All profile fields save and reflect correctly on `GET /venues/:id`
- Opening hours including temporary closures and variable close times save correctly
- Up to 8 photos can be uploaded, reordered, and deleted
- Dragging a photo to position 0 makes it the cover image
- Preview mode renders the venue as it appears to users
