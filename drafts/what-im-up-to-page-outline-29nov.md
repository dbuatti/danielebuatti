# Draft: "What I'm up to" page outline

Status: DRAFT outline for Daniele's approval. Not built yet, not live.

Purpose: one link Daniele can give to anyone who meets him at a gig, party or
event. It replaces a long text with three links and gives each thing a warm line
of context. Arnie's Garden Pawty is the first use case.

## Placement

- URL: danielebuatti.com/what-im-up-to (proposed, not yet created)
- Linked from the homepage and the footer so it is easy to find later.
- One page, three cards, no navigation away from the master brand.

## Page title

What I'm up to

## Opening line

A few things I am involved in, in case you would like to know more or come along.

## Card 1: Kinesiology

- Heading: Kinesiology
- Line: One on one sessions at my Toorak studio, for nervous system, energy and
  wellbeing work.
- Button: Find out more
- Link: kinesiology.danielebuatti.com
- Note: verified live 29 Nov 26, it is the site's own URL per
  ~/dyad-apps/resonance-kinesiology/src/config/integrations.ts. Do not call it
  body work here, and do not mix in the choir or PBH.

## Card 2: Resonance Choir

- Heading: Resonance Choir
- Line: A community choir I direct. Our next performance is "Somewhere Only We
  Know" on Saturday 5 December at Armadale Baptist Church, 10am to 1pm.
- Button: See the choir
- Link: resonancechoir.danielebuatti.com
- Note: no ticket URL verified in accounts.md, so link the choir site only.

## Card 3: Piano by Heart

- Heading: Piano by Heart
- Line: An hour of improvised piano, then tea to close. The next one
  is Saturday 19 December, 5 to 6.30pm at Inner HUMM.
- Button: Find out more
- Link: danielebuatti.com/pianobyheart
- Note: "tea to close", never "tea on arrival". No candle imagery, the room is
  dim with soft visuals.

## Closing line

If any of this speaks to you, I would love to hear from you. You can reach me at
info@danielebuatti.com.

## Build notes for the coding session

- Match the master brand tokens in globals.css and tailwind.config.ts.
- Mobile first, three stacked cards, generous spacing, no image-heavy hero.
- Add the route in src/App.tsx and a metadata entry in src/seo/pages.ts.
- Verify the three links at build time; do not guess a choir ticket URL.
