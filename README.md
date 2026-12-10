# danielebuatti.com

Personal site for Daniele Buatti, pianist, vocal coach and music director (Melbourne).
React 18 + Vite + TypeScript + Tailwind, Supabase-backed admin, store and vouchers.
Deployed on Vercel from `main`.

## Develop

```bash
npm install
npm run dev        # Vite dev server on :8080
```

## Verify

```bash
npm run lint       # ESLint, 0 errors (warnings only, see below)
npm run build      # production build; writes one static HTML head per public page (scripts/vite-plugin-page-meta.ts)
npm run verify     # lint + build
```

## Known issues (tracked, not hidden)

- `npm run typecheck` reports 55 errors, almost all one cluster: react-hook-form
  `Resolver` / `Control` variance in the admin form components
  (`ArrangementForm`, `GiftCardForm`, `LeadForm`, `QuoteForm` and the admin quote
  pages) with zod v4 schemas whose optional fields differ between input and output
  types. The app builds and runs because Vite transpiles without typechecking.
  Fixing this properly means giving each form an explicit input/output type pair
  and testing the admin forms, so it is deliberately not bundled into cosmetic work.
- ESLint reports warnings only: 56 pre-existing `any` types (downgraded to warn in
  `eslint.config.js` as a ratchet), 6 `react-refresh/only-export-components`, and
  3 `react-hooks/exhaustive-deps` on intentional mount-only / watched-field patterns.
- TypeScript is pinned to 5.9.x. 7.x breaks `typescript-eslint` peer ranges and
  removed `baseUrl` from tsconfig; neither tsconfig uses it any more.

## Structure

- `src/pages/` public pages and `src/pages/admin/`
- `src/constants/navigation.ts` single source for nav, services and footer links
- `src/seo/pages.ts` per-page title/description/share image (runtime hook + build plugin)
- `public/sitemap.xml` keep in step with `src/seo/pages.ts` when pages are added
