@AGENTS.md

# web-b2b — Next.js organizer dashboard for Wydarzka

Port 3002. The workspace-level `../CLAUDE.md` describes the multi-repo setup and the task pipeline.

## Commands (from the workspace root: `pnpm -C web-b2b <script>`)

```bash
pnpm dev            # next dev -p 3002
pnpm dev:mock       # same with MSW mocking (NEXT_PUBLIC_API_MOCKING=true)
pnpm lint
pnpm type-check
pnpm build          # must pass before a task is done
pnpm api:generate   # orval: ../backend/docs/openapi.json → src/api/generated/** (react-query hooks, axios)
```

## Layout

- `src/app/` App Router: `layout.tsx`, `providers.tsx` (QueryClientProvider etc.), `globals.css`. Dashboard routes are added by the phase-0/1/2 tasks.
- `src/api/client.ts` axios instance (auth header, base URL, error normalization) used as the orval mutator; `src/api/generated/` is generated — never edit, regenerate with `pnpm api:generate`.
- `src/store/query-client.ts` TanStack Query client and defaults. Server state lives in TanStack Query; only UI state goes into local stores.
- `src/components/ui/` shadcn primitives; feature components in `src/components/<domain>/`.
- `src/hooks/`, `src/lib/utils.ts`.
- `src/mocks/handlers/` + `src/mocks/fixtures/` MSW handlers mirroring the backend contract.
- `orval.config.ts` (tags-split, react-query, axios mutator).

## Conventions

- All backend calls go through generated orval hooks (`useXxxQuery`, `useXxxMutation`). Never hand-write fetch/axios calls to endpoints.
- Mutations invalidate the queries they affect; optimistic updates only where the task asks.
- Forms: react-hook-form + zod schemas colocated with the form; server errors mapped from the standard error shape (`error` code → translated message).
- i18n with next-intl, `pl` and `en` message files; every user-facing string has both keys.
- Design system "Radiant Curator" (`documentation/designs/DESIGN.md`) through the Tailwind tokens configured in phase 0: violet-tinted palette, no 1px borders, glass surfaces for floating elements.
- Every dashboard view has loading, empty and error states.
- Accessibility: keyboard navigable tables/forms, labels on every input, focus management in dialogs.
- Strict TypeScript, exact dependency versions, no `any`, no `@ts-ignore`, no `eslint-disable` to hide real errors.

## Task files

Work is defined in `tasks/<phase>/*.md`. Progress is the checkboxes inside those files; `CURRENT_TASK.md` is generated (`python3 scripts/task-utils.py sync web-b2b` from the root). Tick an item only when the code exists and `pnpm build` passes; use `- [~] … — deferred: reason` for items that need staging or credentials.
