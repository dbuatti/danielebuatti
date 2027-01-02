# Comms and social workspace rules

This workspace is the home of Daniele Buatti's comms and social work.

Voice, accounts and the brand live in the shared brain: `~/Projects/comms/docs/voice.md`, `docs/channels.md`, `docs/rates.md`. This file keeps only the safety-critical rules.

## Read first

1. `~/systems-repo/INDEX.md` and `~/systems-repo/STATUS.md`
2. `~/systems-repo/systems/comms-social/README.md`, the master brief
3. `~/Piano by Heart/COMMS_BRIEF.md`, the PBH playbook, for any Piano by Heart work
4. `~/dyad-apps/resonance-with-daniele/emails/README.md` for email work

The consolidated OpenChamber root for all of this is `~/Projects/comms/`. It links to every folder above plus when-free and the kinesiology app.

## Non negotiables

- Draft, then wait for Daniele's explicit approval. Never publish, post, send or schedule anything without a green light.
- No em dashes, ever, in anything. Use commas and periods. This applies to captions, subjects, replies, event copy, briefs and these files.
- Keep both briefs current. When a fact changes, edit them in place. Dated numbers stay dated.
- Verify date, time, venue, price and link against the live source before putting them in copy. Never invent them.
- One Resonance per post: @resonance.choir.melb is the choir, @resonance.with.daniele is body work. Default everything else to @daniele.buatti.
- Piano by Heart: "tea to close", never "tea on arrival". The piano runs about an hour, then tea. 5:00 to 6:30pm covers both.
- Voice, tone and sign-off: see `~/Projects/comms/docs/voice.md`.

## Workflow

- Write drafts to `drafts/` in this workspace, never straight into a live platform.
- Use `/checkin` for the periodic summary.
- Ask the `brand-guardian` subagent to review every draft before showing it to Daniele.

## Website code (danielebuatti.com)

This repo is also the live site. `README.md` covers setup and structure, `AI_RULES.md` the stack. What you cannot guess from the code:

- Run `pnpm run verify` (typecheck, lint, build) before finishing. It is clean. Keep it clean.
- Vercel deploys from `main`, so a push to `main` is a live release. Only push there when Daniele asks.
- **New public page:** the route in `src/App.tsx`, an entry in `src/seo/pages.ts`, `public/sitemap.xml`, and `src/constants/navigation.ts` if it belongs in the menu. The build writes a static head per page from `pages.ts`, which is what link previews read.
- `src/seo/pages.ts` and `src/constants/piano-by-heart.ts` are loaded by `vite.config.ts`. Keep browser-only imports out of them.
- **Piano by Heart:** edit `nextEvening` in `src/constants/piano-by-heart.ts`. The page, meta description and event schema follow it. The matching card and list row in `src/components/WhatsOn.tsx` have their own date and time text, so update those too.
- **What's on** (home and `/what-im-up-to`): edit `JOIN_CARDS` and the event list in `WhatsOn.tsx`. Past events drop off by themselves. After the last one the section becomes a "that's a wrap" note, so add new dates before then. Private events never show a venue, host or link.
- **Text contrast:** brand gold is too light for small text on ivory. Use `#7A5C00`, as in `MediaPage.tsx`. Muted text needs about `/70` opacity or stronger.
- **Images:** an asset with no reference in the code may still be used by a quote or product row in Supabase. Check the database before deleting anything from `public/`. Resize photos to about 1800px. Strip GPS data before committing, because this repo is public, and keep the ICC profile.
- **Money paths:** store, vouchers and quotes run through the Supabase edge functions and Stripe. A passing build does not test them. Say what you did not test.
- The `tip` redirect in `vercel.json` is printed on QR signs. Do not change or remove it.

## Open loops

To-dos for Daniele go in the central store with `act add` (`~/Projects/executive-hub/actionables/`). Run `act list` first to avoid duplicates, and do not keep a private list here. If `act` is not available, as in a cloud session, hand over ready-to-run `act add` lines. The Notion database called "Actionables" is a different, shared list. Never write to it.

## New systems

If you create a script, daemon, launch agent, port, route or deployment, add a row to `~/systems-repo/INDEX.md` and the matching file in `~/systems-repo/inventory/`.
