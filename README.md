# web-b2b — Wydarzka Organizer Dashboard

Next.js 16 organizer dashboard for the Wydarzka event discovery platform.

## Development

```bash
pnpm dev          # http://localhost:3002
pnpm build
pnpm type-check
pnpm lint
```

## API client

Typed hooks are generated from the backend's OpenAPI spec using orval:

```bash
pnpm api:generate
```

Run this command whenever you pull changes to `../backend/docs/openapi.json`.
Generated files live in `src/api/generated/` and are excluded from version control.
