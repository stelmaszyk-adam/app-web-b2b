# Task 11: Team / Multi-User Management

**Phase:** 2 — B2B Dashboard
**Priority:** P0
**Dependencies:** `tasks/phase-2-b2b/2-09-multi-venue-support.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §2.11`

---

## Objective

Allow organizers to invite team members to co-manage a venue's dashboard, with role-based access control and an audit log.

## Deliverables

- [ ] P0 **Invite team member** (`/settings/team`):
  - Email field + role selector (Admin / Member)
  - Send invitation via `POST /venues/:id/team/invite`
  - Invited user receives email with link to set a password
- [ ] P0 **Role definitions:**
  - Admin: full access including transferring ownership and deleting venue
  - Member: cannot transfer ownership or delete venue
- [ ] P0 **Team member list:**
  - Columns: Name, Email, Role, Last active
  - Actions: Change role (dropdown), Remove (with confirmation)
- [ ] P0 **Audit log** (visible to Admins in `/settings/audit-log`):
  - Columns: Date, Team member, Action, Target
  - Actions logged: event created/edited/deleted, push sent, venue profile updated
  - Read-only — no delete or edit

## Acceptance Criteria

- Invited member receives email and can register with the link
- Member role cannot access "Transfer ownership" or "Delete venue" — those buttons are hidden/disabled
- Audit log shows correct actor for each action
