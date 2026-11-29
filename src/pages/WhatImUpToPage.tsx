"use client";

import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import SeoStructuredData from "@/components/SeoStructuredData";
import { useRouteMeta } from "@/hooks/use-page-meta";
import { cn } from "@/lib/utils";

type CardProps = {
  eyebrow: string;
  title: string;
  description: string;
  meta?: { label: string; value: string }[];
  image?: { src: string; alt: string };
  href: string;
  external?: boolean;
  cta: string;
};

const WhatCard: React.FC<CardProps> = ({ eyebrow, title, description, meta, image, href, external, cta }) => {
  const inner = (
    <div className="flex h-full flex-col">
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden">
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-brand-dark-alt via-brand-dark to-brand-primary/60" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8 text-white">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">{eyebrow}</p>
        <h3 className="mt-2 font-serif text-2xl md:text-3xl font-light leading-tight">{title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/85">{description}</p>
        {meta && (
          <dl className="mt-4 space-y-1 text-[14px] text-white/80">
            {meta.map((item) => (
              <div className="flex gap-3" key={item.label}>
                <dt className="w-14 shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-white/60">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white">
          <span className="underline underline-offset-4 decoration-white/50 group-hover:decoration-white">{cta}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </p>
      </div>
    </div>
  );

  const className = cn(
    "block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-inset"
  );

  return (
    <li className="group relative h-full overflow-hidden rounded-2xl border border-border bg-brand-dark">
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {inner}
        </a>
      ) : (
        <Link to={href} className={className}>
          {inner}
        </Link>
      )}
    </li>
  );
};

const WhatImUpToPage: React.FC = () => {
  useRouteMeta("/what-im-up-to");

  return (
    <div className="relative">
      <SeoStructuredData />

      <section className="container pb-16 pt-16 md:pt-24">
        <p className="eyebrow">Toorak &middot; Melbourne</p>
        <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] text-brand-dark">
          What I&rsquo;m <em className="italic text-brand-primary">up to</em>
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground">
          A few things I am involved in, in case you would like to know more or come along.
        </p>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="container py-14 lg:py-20">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <WhatCard
              eyebrow="Kinesiology"
              title="One on one sessions"
              description="Kinesiology and somatic work at my Toorak studio, for nervous system, energy and wellbeing."
              href="https://kinesiology.danielebuatti.com"
              external
              cta="Find out more"
            />
            <WhatCard
              eyebrow="Resonance Choir"
              title="Somewhere Only We Know"
              description="A community choir I direct. We learn the Keane song in four parts, no experience needed, I teach each part at the piano."
              meta={[
                { label: "When", value: "Saturday 5 December 2026, 10am to 1pm" },
                { label: "Where", value: "Armadale Baptist Church, 88 Kooyong Road" },
              ]}
              image={{ src: "/events/resonance-choir-dec.png", alt: "Resonance Pop-Up Choir: Somewhere Only We Know artwork" }}
              href="https://resonancechoir.danielebuatti.com"
              external
              cta="See the choir"
            />
            <WhatCard
              eyebrow="Piano by Heart"
              title="An hour of improvised piano"
              description="A dim room with soft visuals, then tea to close. A place to rest and restore."
              meta={[
                { label: "When", value: "Saturday 19 December 2026, 5:00 to 6:30pm" },
                { label: "Where", value: "Inner HUMM, 144 St Kilda Rd, St Kilda" },
              ]}
              image={{ src: "/events/piano-by-heart-19-dec.png", alt: "Piano by Heart artwork" }}
              href="https://www.danielebuatti.com/pianobyheart"
              external
              cta="Find out more"
            />
          </ul>
        </div>
      </section>

      <section className="container py-16 md:py-20">
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          If any of this speaks to you, I would love to hear from you.
        </p>
        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-primary px-7 py-3 text-base font-medium text-white shadow-soft transition-colors hover:bg-brand-dark"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Get in touch
        </Link>
      </section>
    </div>
  );
};

export default WhatImUpToPage;
