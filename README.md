# danielebuatti.com

Personal site for Daniele Buatti, pianist, vocal coach and music director (Melbourne).
React 18 + Vite + TypeScript + Tailwind, Supabase-backed admin, store and vouchers.
Deployed on Vercel from `main`.

## Develop

```bash
pnpm install
pnpm run dev        # Vite dev server on :8080
```

## Verify

```bash
pnpm run lint       # ESLint, 0 errors (warnings only, see below)
pnpm run build      # production build; writes one static HTML head per public page (scripts/vite-plugin-page-meta.ts)
pnpm run verify     # lint + build
```

## Notes

- Typecheck and lint are clean (0 errors, 0 warnings). Keep them that way:
  `pnpm run verify` runs typecheck, lint and build.
- Forms whose zod schema uses `.default()` or `.coerce()` are typed by their
  input shape (`z.input`) with the submit handler receiving the output shape
  (`z.infer`). The quote flow is the exception: `QuoteFormValues` (the output
  type) is shared across the builder, editor, form components and quote
  utilities, and both builders always supply every field, so the resolver
  variance is bridged with one cast at each builder's `useForm` call.
- Thrown values are narrowed with `getErrorMessage` in `src/utils/error.ts`
  instead of `any` catches. It duck-types the `message` property because
  Supabase errors are plain objects, not `Error` instances.
- TypeScript is pinned to 5.9.x. 7.x breaks `typescript-eslint` peer ranges and
  removed `baseUrl` from tsconfig; neither tsconfig uses it any more.

## Structure

- `src/pages/` public pages and `src/pages/admin/`
- `src/constants/navigation.ts` single source for nav, services and footer links
- `src/seo/pages.ts` per-page title/description/share image (runtime hook + build plugin)
- `public/sitemap.xml` keep in step with `src/seo/pages.ts` when pages are added
