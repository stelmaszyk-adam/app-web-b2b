# Task 07: i18n Setup

**Phase:** 0 — Foundations & Component Library
**Priority:** P0
**Dependencies:** 0-00 (Project Scaffold)
**Reference:** `documentation/ARCHITECTURE.md §6`, `documentation/ROADMAP-web-b2b.md §0`

---

## Objective

Configure internationalization for Web B2B using `next-intl`. The dashboard is Polish-first with English as a secondary language. All UI strings must go through the i18n layer — no hardcoded Polish or English strings in component code.

## Deliverables

### 1. Install and configure next-intl

- [ ] Install `next-intl` (runtime dependency)
- [ ] Configure `next.config.ts` with the `next-intl` plugin
- [ ] Create `src/i18n/routing.ts` — define supported locales and default locale:
  ```ts
  export const routing = defineRouting({
    locales: ['pl', 'en'],
    defaultLocale: 'pl'
  })
  ```
- [ ] Create `src/middleware.ts` — `next-intl` middleware for locale detection and routing
- [ ] Update `src/app/[locale]/layout.tsx` — wrap with `NextIntlClientProvider`

### 2. Message files

- [ ] Create `messages/pl.json` — Polish messages (primary language)
- [ ] Create `messages/en.json` — English messages (secondary)
- [ ] Organize messages by feature namespace:
  ```json
  {
    "common": { "save": "Zapisz", "cancel": "Anuluj", "delete": "Usuń", ... },
    "auth": { "login": "Zaloguj się", "register": "Zarejestruj się", ... },
    "dashboard": { "title": "Panel", ... },
    "events": { "createEvent": "Utwórz wydarzenie", ... },
    "venue": { "profile": "Profil miejsca", ... },
    "push": { "sendNotification": "Wyślij powiadomienie", ... },
    "analytics": { "followers": "Obserwujący", ... },
    "settings": { "account": "Konto", ... },
    "errors": { "notFound": "Nie znaleziono strony", ... }
  }
  ```
- [ ] Populate both `pl.json` and `en.json` with all keys (English as fallback for any missing Polish strings)

### 3. Type-safe translations

- [ ] Configure TypeScript autocomplete for message keys (next-intl global types)
- [ ] Create `src/i18n/request.ts` — server-side message loading via `getRequestConfig`
- [ ] Verify `useTranslations('namespace')` works in client components and `getTranslations` in server components

### 4. Language switcher

- [ ] Create `src/components/layout/language-switcher.tsx`
- [ ] Simple toggle: `PL | EN` in the account settings page (not in the top bar — dashboard is primarily Polish-speaking organizers)
- [ ] Uses `next-intl` `useRouter` and `usePathname` for locale switching without page reload

### 5. Date and number formatting

- [ ] Use `next-intl` `useFormatter()` for all date and number formatting:
  - Polish: `dd.MM.yyyy HH:mm` format
  - Numbers: Polish locale separators (space as thousands separator, comma as decimal)
- [ ] Create `src/lib/format.ts` — server-side formatter helpers using `getFormatter()`

## Acceptance Criteria

- Navigating to `/pl/dashboard` and `/en/dashboard` renders the dashboard in the correct language
- Default locale (`/pl`) works without explicit locale prefix (or with redirect — per next-intl routing config)
- All static strings in the dashboard shell (`<Sidebar>`, `<TopBar>`) come from i18n keys, not hardcoded text
- `useTranslations` key autocomplete works in VS Code / IDE
- `pnpm type-check` passes with next-intl types configured
- Date formatting renders as `dd.MM.yyyy` in Polish and standard format in English
