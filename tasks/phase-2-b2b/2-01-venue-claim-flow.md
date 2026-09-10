# Task 01: Venue Claim Flow

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-1-core/1-01-auth-pages.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.1`

---

## Objective

Build the full venue claiming flow: from landing page through SMS/email verification to successful claim with aggregated event handover.

## Deliverables

### 1. Claim landing page

- [ ] P0 Landing page: "Do you manage this venue? Claim the profile for free."
- [ ] P0 Search and select venue from the map data
- [ ] P0 Link to claim landing from venue public pages on Web B2C

### 2. Register new venue (not on the map)

- [ ] P0 Form: venue name, address, category, phone, email
- [ ] P0 Address validation via Nominatim geocoding
- [ ] P0 Fallback: manual pin drag on map when address not recognized (GPS coordinates saved, text address entered manually without validation)
- [ ] P0 On submit: venue sent to admin review queue (max 24h turnaround)
- [ ] P0 On admin approval: organizer auto-becomes owner without a separate claim step

### 3. Verification methods

- [ ] P0 **Method 1 — SMS OTP:** enter phone number → receive OTP → submit OTP (`POST /claims/verify/sms`)
- [ ] P0 **Method 2 — Email:** auto-match organizer email domain with venue website domain; send verification link or code (`POST /claims/verify/email`)
- [ ] P1 **Method 3 — Google Business Profile:** OAuth flow linking GMB account
- [ ] P1 **Method 4 — Document upload:** upload CEIDG/KRS/invoice for manual admin review

### 4. Post-claim: aggregated event handover

- [ ] P0 On successful claim: existing aggregated events "adopted" — ownership transfers
- [ ] P0 Organizer sees post-claim review UI: list of adopted events with Confirm / Edit / Delete per event
- [ ] P0 Confirmed adopted events appear under organizer's management
- [ ] P0 Aggregation pipeline stops importing new events for claimed venues

## Acceptance Criteria

- SMS OTP verification completes claim end-to-end
- Newly registered venue (not on map) enters admin review queue
- Post-claim review UI shows all adopted events before publishing
- `GET /venues/mine` returns the claimed venue after successful claim
