# Task 01: Auth Pages

**Phase:** 1 — Core
**Priority:** P0
**Dependencies:** `tasks/phase-0-foundations/0-00-project-scaffold.md`
**Reference:** `documentation/ROADMAP-web-b2b.md §1.1`

---

## Objective

Build the organizer authentication pages: registration, login, email verification, and password reset. These are the entry points to the dashboard — no other phase-1 work is accessible without them.

## Deliverables

### 1. Registration page (`/register`)

- [ ] P0 Organizer registration form: company email + password fields
- [ ] P0 Required ToS checkbox with link to Privacy Policy and Terms of Service
- [ ] P0 Send `tos_accepted: true` + current ToS version in the registration API call
- [ ] P0 Validation: email format, password strength (min 8 chars), checkbox required
- [ ] P0 On success: redirect to email verification notice page

### 2. Login page (`/login`)

- [ ] P0 Email + password form
- [ ] P0 "Forgot password?" link to password reset page
- [ ] P0 JWT token stored in httpOnly cookie (handled by API client interceptor)
- [ ] P0 On success: redirect to dashboard home (`/`)

### 3. Email verification page (`/verify-email`)

- [ ] P0 "Check your email" message with resend link
- [ ] P0 Handle `?token=` query param: call `POST /auth/verify-email` on load
- [ ] P0 On success: redirect to login with success toast
- [ ] P0 On expired token: show "Link expired — resend email" CTA

### 4. Password reset pages

- [ ] P0 Request reset page (`/forgot-password`): email input, submit calls `POST /auth/forgot-password`
- [ ] P0 Set new password page (`/reset-password?token=`): new password + confirm fields

### 5. Re-consent modal (ToS version change)

- [ ] P0 Intercept dashboard navigation when backend returns `TOS_ACCEPTANCE_REQUIRED`
- [ ] P0 Full-screen modal with ToS summary and "I accept" button
- [ ] P0 "I accept" button calls `POST /auth/tos/accept` then resumes navigation
- [ ] P0 Block all dashboard routes until accepted (no dismiss)

### 6. Route protection

- [ ] P0 Middleware (`middleware.ts`): redirect unauthenticated users to `/login` for all `/(dashboard)/*` routes
- [ ] P0 Redirect authenticated users away from `/login` and `/register` to dashboard home

## Acceptance Criteria

- Registration creates an account and triggers verification email
- Login with verified email reaches the dashboard; unverified email shows helpful error
- Password reset flow works end-to-end
- Unauthenticated access to dashboard routes redirects to `/login`
- ToS re-consent modal blocks dashboard until accepted
