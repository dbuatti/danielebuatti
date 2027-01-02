"use client";

import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { nextEvening } from "@/constants/piano-by-heart";

/**
 * "What I'm up to" (homepage #whats-on).
 *
 * Two modes. "full" shows a few big cards for the gatherings you can join,
 * then the full list in date order. "preview" shows only the next few
 * upcoming events and a link through to the full page. Each event carries an
 * ISO date; anything whose day has passed drops out on its own. Once the last
 * listed event (6 February 2027) is behind us the section becomes a short
 * "that's a wrap for now" note.
 *
 * No new dependencies: the date maths is a couple of local helpers.
 */

type Artwork = { src: string; alt: string };

type JoinCard = {
  id: string;
  date: string; // ISO, Melbourne local day
  eyebrow: string;
  title: string;
  description: string;
  when: string;
  where: string;
  href: string;
  cta: string;
  image?: Artwork;
  placeholder: string; // tailwind gradient, used when there is no artwork file
};

type ListEvent = {
  id: string;
  date: string; // ISO
  day: string; // "04"
  weekday: string; // "Fri"
  time: string;
  title: string;
  detail: string; // venue, or "Private event"
  note?: string; // role, price, free, and so on
  href?: string; // public events link out; private events never do
};

const JOIN_CARDS: JoinCard[] = [
  {
    id: "resonance",
    date: "2026-12-05",
    eyebrow: "Resonance Pop-Up Choir",
    title: "Somewhere Only We Know",
    description:
      "A morning of singing together. We learn Somewhere Only We Know by Keane in four parts, no experience needed, I teach each part at the piano.",
    when: "Saturday 5 December 2026, 10am to 1pm",
    where: "Armadale Baptist Church, Auditorium, 88 Kooyong Road, Armadale",
    href: "https://events.humanitix.com/resonance-choir-dec",
    cta: "Book",
    image: {
      src: "/events/resonance-choir-dec.webp",
      alt: "Resonance Pop-Up Choir: Somewhere Only We Know artwork",
    },
    placeholder: "from-brand-dark-alt via-brand-dark to-brand-primary/60",
  },
  {
    id: "cosmic-mass",
    date: "2026-12-11",
    eyebrow: "Cosmic Mass II",
    title: "A collective vocal experience",
    description:
      "A free evening of humming, harmony and silence at St Peter's Eastern Hill. I'm the special guest at the piano.",
    when: "Friday 11 December 2026, 6:30 to 8pm",
    where: "St Peter's Eastern Hill, 15 Gisborne Street, East Melbourne",
    href: "https://events.humanitix.com/cosmic-mass-ii-a-collective-vocal-experience",
    cta: "Register",
    image: {
      src: "/events/cosmic-mass.jpg",
      alt: "Cosmic Mass II: A Collective Vocal Experience poster",
    },
    placeholder: "from-brand-blue/70 via-brand-dark to-brand-dark-alt",
  },
  {
    id: "mama-alto",
    date: "2026-12-12",
    eyebrow: "Mama Alto",
    title: "The 15th Annual Holiday Special",
    description:
      "Mama Alto's much-loved holiday cabaret, back for its fifteenth year. I'm at the piano.",
    when: "Saturday 12 December 2026, 7pm",
    where: "Chapel Off Chapel, Prahran",
    href: "https://chapeloffchapel.com.au/show/the-15th-annual-mama-alto-holiday-special/",
    cta: "Tickets",
    image: {
      src: "/events/mama-alto.jpg",
      alt: "The 15th Annual Mama Alto Holiday Special artwork",
    },
    placeholder: "from-brand-magenta/60 via-brand-dark to-brand-dark-alt",
  },
  {
    id: "piano-by-heart",
    date: "2027-01-30",
    eyebrow: "Piano by Heart",
    title: "An hour of improvised piano",
    description:
      "A dim room with soft visuals, then tea to close. A place to rest and restore.", // TODO add January theme when set
    when: "Saturday 30 January 2027, 5:00 to 6:30pm",
    where: "Inner HUMM, 144 St Kilda Rd, St Kilda",
    href: nextEvening?.bookingUrl ?? "",
    cta: "Book",
    image: {
      src: "/events/piano-by-heart-19-dec.webp",
      alt: "Piano by Heart artwork",
    },
    placeholder: "from-brand-dark-alt via-brand-dark to-brand-primary/60",
  },
  {
    id: "resonance-feb",
    date: "2027-02-06",
    eyebrow: "Resonance Pop-Up Choir",
    title: "One song. Four parts. One Saturday morning.",
    description:
      "Resonance returns for 2027. We learn one song together in four-part harmony, each part taught step by step at the piano, and bring it together as a choir by the end of the morning. The song will be announced soon.",
    when: "Saturday 6 February 2027, 10am to 1pm",
    where: "Armadale Baptist Church, Auditorium, 88 Kooyong Road, Armadale",
    href: "https://events.humanitix.com/resonance-choir-6-feb-2027",
    cta: "Book",
    image: {
      src: "/events/resonance-choir-cloud.webp",
      alt: "Resonance Pop-Up Choir cloud artwork",
    },
    placeholder: "from-brand-dark-alt via-brand-dark to-brand-primary/60",
  },
];

const LIST_EVENTS: ListEvent[] = [
  {
    id: "boroondara",
    date: "2026-12-04",
    day: "04",
    weekday: "Fri",
    time: "6-8pm",
    title: "Boroondara Summer Series, festive cafe activation",
    detail: "Burwood Village, 1393-1395 Toorak Rd, Camberwell",
    note: "Solo keys and vocals, free, walk past",
  },
  {
    id: "resonance-list",
    date: "2026-12-05",
    day: "05",
    weekday: "Sat",
    time: "10am-1pm",
    title: "Resonance Pop-Up Choir: Somewhere Only We Know",
    detail: "Armadale Baptist Church Auditorium, 88 Kooyong Rd, Armadale",
    note: "I run it",
    href: "https://events.humanitix.com/resonance-choir-dec",
  },
  {
    id: "pbh-private",
    date: "2026-12-07",
    day: "07",
    weekday: "Mon",
    time: "",
    title: "Piano by Heart, private session",
    detail: "Private event",
  },
  {
    id: "insight-timer",
    date: "2026-12-11",
    day: "11",
    weekday: "Fri",
    time: "11am AEDT",
    title: "Insight Timer Live: end-of-year celebration",
    detail: "Online",
    note: "Performing",
    href: "https://insighttimer.com/live/a3b636a6-0053-42fd-84d0-4b86ae139789",
  },
  {
    id: "cosmic-mass-list",
    date: "2026-12-11",
    day: "11",
    weekday: "Fri",
    time: "6:30-8pm",
    title: "Cosmic Mass II: A Collective Vocal Experience (HeartBeats x Lala Witika)",
    detail: "St Peter's Eastern Hill, 15 Gisborne St, East Melbourne",
    note: "Special guest, improvised piano, free, registration required",
    href: "https://events.humanitix.com/cosmic-mass-ii-a-collective-vocal-experience",
  },
  {
    id: "mama-alto-list",
    date: "2026-12-12",
    day: "12",
    weekday: "Sat",
    time: "7pm",
    title: "The 15th Annual Mama Alto Holiday Special",
    detail: "Chapel Off Chapel (The Chapel), Prahran",
    note: "Music director and piano, $30, $25 conc",
    href: "https://chapeloffchapel.com.au/show/the-15th-annual-mama-alto-holiday-special/",
  },
  {
    id: "ben-clark",
    date: "2026-12-15",
    day: "15",
    weekday: "Tue",
    time: "",
    title: "Carols and cabaret, private session",
    detail: "Private event",
  },
  {
    id: "pbh-session-2",
    date: "2027-01-30",
    day: "30",
    weekday: "Sat",
    time: "5-6:30pm",
    title: "Piano by Heart, next evening",
    detail: "Inner HUMM, 144 St Kilda Rd, St Kilda",
    note: "I run it",
    href: nextEvening?.bookingUrl ?? "",
  },
  {
    id: "resonance-feb-list",
    date: "2027-02-06",
    day: "06",
    weekday: "Sat",
    time: "10am-1pm",
    title: "Resonance Pop-Up Choir: February session",
    detail: "Armadale Baptist Church Auditorium, 88 Kooyong Rd, Armadale",
    note: "I run it",
    href: "https://events.humanitix.com/resonance-choir-6-feb-2027",
  },
];

// The last day of the listed run. From the day after onward the section becomes
// the "that's a wrap for now" note.
const SEASON_END = "2027-02-06";

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function parseISODay(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).getTime();
}

// True when the given ISO day is earlier than today (local time).
function isPastDay(iso: string, now: Date): boolean {
  return parseISODay(iso) < startOfDay(now);
}

// "Jan", "Feb" and so on, so a list that runs across months reads clearly.
function monthLabel(iso: string): string {
  return new Date(parseISODay(iso)).toLocaleDateString("en-AU", { month: "short" });
}

const JoinCardView: React.FC<{ card: JoinCard }> = ({ card }) => (
  <li className="group relative overflow-hidden rounded-2xl border border-border bg-brand-dark">
    <a
      href={card.href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex min-h-[340px] flex-col justify-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-inset lg:min-h-[380px]"
      aria-label={`${card.cta} for ${card.eyebrow}: ${card.title}`}
    >
      {card.image ? (
        <img
          src={card.image.src}
          alt={card.image.alt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${card.placeholder} transition-transform duration-700 ease-out-expo group-hover:scale-105`}
          aria-hidden="true"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" aria-hidden="true" />
      <div className="relative p-6 md:p-8 text-white">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">{card.eyebrow}</p>
        <h3 className="mt-2 font-serif text-2xl md:text-3xl font-light leading-tight">{card.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/85">{card.description}</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-4">
          <dl className="space-y-1 text-[14px] text-white/80">
            <div className="flex gap-3">
              <dt className="w-14 shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-white/60">When</dt>
              <dd>{card.when}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-14 shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-white/60">Where</dt>
              <dd>{card.where}</dd>
            </div>
          </dl>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-white/25">
            {card.cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  </li>
);

const ListRow: React.FC<{ event: ListEvent }> = ({ event }) => {
  const inner = (
    <>
      <div className="flex w-14 shrink-0 flex-col items-center pt-0.5">
        <span className="font-serif text-3xl leading-none text-brand-dark">{event.day}</span>
        <span className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {monthLabel(event.date)}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-serif text-lg md:text-xl font-light leading-snug text-brand-dark">{event.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          <span>{event.weekday}{event.time ? ` ${event.time}` : ""} &middot; </span>
          <span>{event.detail}</span>
          {event.note ? <span> &middot; {event.note}</span> : null}
        </p>
      </div>
      {event.href ? (
        <ArrowUpRight
          className="mt-1 h-5 w-5 shrink-0 text-brand-dark/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-primary"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (event.href) {
    return (
      <li>
        <a
          href={event.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 focus-visible:ring-inset md:gap-6"
        >
          {inner}
        </a>
      </li>
    );
  }

  return <li className="flex items-start gap-4 py-5 md:gap-6">{inner}</li>;
};

const WhatsOn: React.FC<{ variant?: "full" | "preview" }> = ({ variant = "full" }) => {
  const now = new Date();
  const afterSeason = isPastDay(SEASON_END, now);
  const isPreview = variant === "preview";

  const cards = JOIN_CARDS.filter((card) => !isPastDay(card.date, now));
  const events = LIST_EVENTS.filter((event) => !isPastDay(event.date, now));
  // LIST_EVENTS is already in date order. The preview takes only the soonest few.
  const previewEvents = events.slice(0, 3);

  return (
    <section id="whats-on" className="border-y border-border bg-card/40">
      <div className="container py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">What I&rsquo;m up to</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-light leading-[1.08] text-brand-dark">What&rsquo;s on</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Choirs, cabaret, carols and a lot of piano. Here&rsquo;s where you&rsquo;ll find me next.
          </p>
        </div>

        {afterSeason ? (
          <div className="mt-12 rounded-2xl border border-border bg-card p-8 md:p-12">
            <p className="eyebrow">See you soon</p>
            <h3 className="mt-3 font-serif text-3xl md:text-4xl font-light leading-tight text-brand-dark">
              That&rsquo;s a wrap for now
            </h3>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Thank you for a lovely season of music. New dates will be announced here soon, and I would love to see
              you at the next one.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/pianobyheart"
                className="group inline-flex items-center gap-2 font-medium text-brand-dark"
              >
                Find out about Piano by Heart
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              {isPreview ? (
                <Link
                  to="/what-im-up-to"
                  className="group inline-flex items-center gap-2 font-medium text-brand-dark"
                >
                  See everything I&rsquo;m up to
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        ) : (
          <>
            {!isPreview && cards.length > 0 ? (
              <div className="mt-14">
                <h3 className="font-serif text-2xl md:text-3xl font-light text-brand-dark">Come and join me</h3>
                <ul className="mt-8 grid gap-6 md:grid-cols-2">
                  {cards.map((card) => (
                    <JoinCardView key={card.id} card={card} />
                  ))}
                </ul>
              </div>
            ) : null}

            {(isPreview ? previewEvents : events).length > 0 ? (
              <div className={isPreview ? "mt-12" : "mt-16"}>
                <h3 className="font-serif text-2xl md:text-3xl font-light text-brand-dark">
                  {isPreview ? "Coming up" : "The full list"}
                </h3>
                <ul className="mt-6 divide-y divide-border border-t border-border">
                  {(isPreview ? previewEvents : events).map((event) => (
                    <ListRow key={event.id} event={event} />
                  ))}
                </ul>
                {!isPreview && events.some((event) => event.id === "cosmic-mass-list") ? (
                  <p className="mt-4 text-xs text-muted-foreground">Cosmic Mass poster by Jessie Sanbrook.</p>
                ) : null}
              </div>
            ) : null}

            {isPreview ? (
              <Link
                to="/what-im-up-to"
                className="group mt-9 inline-flex items-center gap-2 font-medium text-brand-dark"
              >
                See everything I&rsquo;m up to
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
};

export default WhatsOn;