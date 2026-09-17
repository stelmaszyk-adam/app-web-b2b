# Task Sequence — web-b2b

> **Do not edit ticks or the Next line by hand.** Progress is derived from the
> `[ ]`/`[x]` checkboxes inside each task file. Regenerate this file with
> `python3 scripts/task-utils.py sync web-b2b` (run from the workspace root).

**Next:** `tasks/phase-0-foundations/0-03-design-tokens-and-tailwind-config.md`

---

## How to run the task loop

From the workspace root (one task file per fresh Claude session, with plan →
implement → verify → review → commit):

```
./scripts/run-tasks.sh web-b2b              # run until done or blocked
./scripts/run-tasks.sh web-b2b --max-tasks 1
./scripts/run-tasks.sh web-b2b --dry-run
```

Interactive alternative inside this repo: open the file named in **Next**,
implement its open items, tick each `[x]` only once the code and tests exist,
run `pnpm lint && pnpm type-check` (backend/mobile: also `pnpm test`), then run
`sync` again.

---

## Task Sequence

### Phase 0 — Foundations

- [x] `tasks/phase-0-foundations/0-01-api-client-setup.md`
- [x] `tasks/phase-0-foundations/0-02-mock-environment-msw.md`
- [ ] `tasks/phase-0-foundations/0-03-design-tokens-and-tailwind-config.md` _(4 open)_
- [ ] `tasks/phase-0-foundations/0-04-core-shadcn-components.md` _(29 open)_
- [ ] `tasks/phase-0-foundations/0-05-b2b-specific-components.md` _(42 open)_
- [ ] `tasks/phase-0-foundations/0-06-dashboard-layout-shell.md` _(33 open)_
- [ ] `tasks/phase-0-foundations/0-07-i18n-setup.md` _(17 open)_
- [ ] `tasks/phase-0-foundations/0-08-accessibility-foundations.md` _(20 open)_
- [ ] `tasks/phase-0-foundations/0-09-github-actions-ci-cd.md` _(12 open)_
- [x] `tasks/phase-0-foundations/0-00-project-scaffold.md`

### Phase 1 — Core

- [ ] `tasks/phase-1-core/1-01-auth-pages.md` _(21 open)_
- [ ] `tasks/phase-1-core/1-09-i18n.md` _(9 open)_
- [ ] `tasks/phase-1-core/1-10-tos-acceptance.md` _(4 open)_
- [ ] `tasks/phase-1-core/1-12-error-monitoring.md` _(9 open)_
- [ ] `tasks/phase-1-core/1-11-cookie-consent.md` _(4 open)_

### Phase 2 — B2B Dashboard

- [ ] `tasks/phase-2-b2b/2-01-venue-claim-flow.md` _(16 open)_
- [ ] `tasks/phase-2-b2b/2-02-organizer-onboarding.md` _(5 open)_
- [ ] `tasks/phase-2-b2b/2-03-venue-profile-management.md` _(14 open)_
- [ ] `tasks/phase-2-b2b/2-04-event-management.md` _(25 open)_
- [ ] `tasks/phase-2-b2b/2-05-push-notifications.md` _(8 open)_
- [ ] `tasks/phase-2-b2b/2-06-analytics.md` _(8 open)_
- [ ] `tasks/phase-2-b2b/2-09-multi-venue-support.md` _(3 open)_
- [ ] `tasks/phase-2-b2b/2-10-responsive-and-error-states.md` _(13 open)_
- [ ] `tasks/phase-2-b2b/2-11-team-management.md` _(4 open)_
- [ ] `tasks/phase-2-b2b/2-12-account-settings.md` _(8 open)_

### Phase 2.5 — Blog Editor

- [ ] `tasks/phase-2-5-blog/2-5-01-blog-post-list.md` _(6 open)_
- [ ] `tasks/phase-2-5-blog/2-5-02-blog-editor.md` _(10 open)_
- [ ] `tasks/phase-2-5-blog/2-5-03-autosave-and-submit.md` _(14 open)_

### Phase 3 — Marketing

- [ ] `tasks/phase-3-marketing/3-01-marketing-landing-page.md` _(18 open)_

### Phase 4 — Testing

- [ ] `tasks/phase-4-testing/4-01-e2e-tests.md` _(7 open)_

### Phase 5 — Post-Launch (P2 — after PMF validation)

- [ ] `tasks/phase-5-postlaunch/5-01-postlaunch-overview.md` _(10 open)_
