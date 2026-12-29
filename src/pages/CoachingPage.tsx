"use client";

import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Leaf, Megaphone, Mic2 } from "lucide-react";
import DynamicImage from "@/components/DynamicImage";
import { ArrowLink, CtaBand, PageHeader, SectionIntro } from "@/components/editorial";
import { primaryButton } from "@/lib/button-styles";
import { useRouteMeta } from "@/hooks/use-page-meta";

const strands = [
  {
    icon: Mic2,
    title: "Voice and piano",
    body: [
      "Singing technique, choosing songs, and getting ready for auditions and performances. Piano skills for singers and music directors. Sight-reading and theory if you want them.",
    ],
    line: "We try everything out in real songs.",
    link: { label: "See lesson details and prices", to: "/voice-piano-services" },
  },
  {
    icon: Leaf,
    title: "Body and breath",
    body: [
      "We look at how you stand, how you breathe, and where you hold tension, especially when you're nervous. I'll often ask what you felt, so you learn to notice it yourself.",
      "This has its roots in yoga, Alexander Technique and Feldenkrais. I'm also a trained kinesiologist, and that practice runs separately.",
    ],
    line: "The aim is a voice that responds, not one that’s managed.",
    link: { label: "Book a kinesiology session", href: "https://kinesiology.danielebuatti.com/" },
  },
  {
    icon: Megaphone,
    title: "Speaking and presence",
    body: [
      "For speeches, presentations, on-camera work and acting. We practise staying grounded, knowing what you want to say, and saying it clearly while people are watching.",
    ],
    line: "The same work, with words instead of songs.",
  },
];

const CoachingPage: React.FC = () => {
  useRouteMeta("/coaching");

  return (
    <div>
      <PageHeader
        eyebrow="One-to-one coaching"
        title={
          <>
            Voice, body and <em className="italic text-brand-primary">being heard.</em>
          </>
        }
        lede="One-to-one coaching for singers, actors, speakers and anyone who uses their voice in front of people."
        actions={
          <>
            <Link to="/voice-piano-services#book" className={primaryButton}>
              Check availability &amp; book
            </Link>
            <ArrowLink to="/contact">Ask a question first</ArrowLink>
          </>
        }
      >
        <p className="mt-8 max-w-xl border-l-2 border-brand-primary/60 pl-5 text-base leading-relaxed text-brand-dark/75">
          My focus is embodiment: making sound from a centred, grounded place, so it feels connected and clear.
        </p>
      </PageHeader>

      {/* Wide image */}
      <section className="container">
        <div className="overflow-hidden rounded-3xl shadow-lifted">
          <DynamicImage
            src="/danielecalmatpiano.jpeg"
            alt="Daniele Buatti in flow at the piano"
            className="h-[340px] w-full object-cover sm:h-[460px] lg:h-[560px]"
            style={{ objectPosition: "center 12%" }}
            width={1400}
            height={800}
            priority
          />
        </div>
      </section>

      {/* The work */}
      <section className="container py-24 lg:py-32">
        <SectionIntro eyebrow="The work" title="What we work on">
          Most sessions use a bit of all three. We start with what you need that day.
        </SectionIntro>

        <ol className="mt-16 divide-y divide-border border-y border-border">
          {strands.map(({ icon: Icon, title, body, line, link }, i) => (
            <li key={title} className="grid gap-6 py-12 md:grid-cols-[180px_1fr] lg:grid-cols-[240px_1fr_1fr] lg:gap-12">
              <div className="flex items-center gap-4 md:flex-col md:items-start">
                <span className="font-serif text-sm text-brand-primary">0{i + 1}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-brand-dark/80">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-light leading-tight text-brand-dark">{title}</h3>
                <p className="mt-5 font-serif text-xl italic leading-snug text-brand-dark/80">{line}</p>
                {link &&
                  ("href" in link && link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-6 inline-flex items-center gap-1.5 font-medium text-brand-primary"
                    >
                      {link.label}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <ArrowLink to={(link as { to: string }).to} className="mt-6 text-brand-primary">
                      {link.label}
                    </ArrowLink>
                  ))}
              </div>
              <div className="space-y-4 text-[17px] leading-relaxed text-muted-foreground md:col-start-2 lg:col-start-3">
                {body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        eyebrow="Beyond coaching"
        title="Other things I do"
        text="I also work as a pianist, music director and arranger. That includes live events, shows, AMEB accompanying, custom sheet music and backing tracks."
        primary={{ label: "Book a session", to: "/voice-piano-services#book" }}
        secondary={{ label: "Explore all services", to: "/projects-resources" }}
      />
    </div>
  );
};

export default CoachingPage;
