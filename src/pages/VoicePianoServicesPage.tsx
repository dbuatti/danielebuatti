"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import DynamicImage from "@/components/DynamicImage";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CalEmbed from "@/components/CalEmbed";
import { ArrowLink } from "@/components/editorial";
import LessonLengthPicker from "@/components/voice-piano/LessonLengthPicker";
import Testimonials from "@/components/voice-piano/Testimonials";
import { type LessonLength, lessonLengths } from "@/constants/lesson-lengths";
import { useRouteMeta } from "@/hooks/use-page-meta";
import { primaryButton } from "@/lib/button-styles";

const pageNav = [
  { label: "Lessons", href: "#lessons" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
  { label: "Book", href: "#book" },
];

const selfSelectCards = [
  {
    title: "Getting ready for something.",
    body: "Audition, callback, exam, opening night. We choose the cut, mark the breaths, settle the tempo, and work out what the song is about. If it's this Friday, we go straight to the song.",
    links: [
      { label: "Audition Cut Playthrough", to: "/audition-cut-playthrough" },
      { label: "AMEB Accompanying", to: "/ameb-accompanying" },
    ],
  },
  {
    title: "Nervous in front of people.",
    body: "You can sing it at home, then someone's watching and it all tightens up. We look at what your body does when that happens, and practise coming back to your feet, your breath and the story.",
  },
  {
    title: "In a show.",
    body: "Learning a role, holding a harmony line, and looking after your voice across a run. If something starts to feel tight, come in early.",
  },
  {
    title: "Singing for yourself.",
    body: "Coming back after years away, singing in a choir, or starting from scratch. You don't need a goal or a performance to work towards.",
  },
  {
    title: "Piano.",
    body: "Complete beginners, and singers, teachers and music directors who need to play in rehearsals.",
    anchor: { label: "Piano", href: "#piano" },
  },
];

const firstLessonSteps = [
  "We talk about what you've brought and what you'd like to work on.",
  "We warm up with some movement, some breathing and some easy sounds.",
  "You sing or play something. Part of a song is fine.",
  "Afterwards I email you notes, with one or two things to practise.",
];

const approachCards = [
  {
    title: "Get grounded.",
    body: "We start with your feet, your knees and your weight, and let the neck and jaw soften. Some days that's a few minutes, some days it's longer.",
  },
  {
    title: "Let the breath come in.",
    body: "Many of us grab at a breath before we sing. We practise breathing all the way out, then letting the next breath come in low and on its own.",
  },
  {
    title: "Notice what you feel.",
    body: "I'll often ask what you felt. Maybe your jaw got tight, or you held your breath. Once you can notice it yourself, you can work with it at home.",
  },
  {
    title: "Take it into the song.",
    body: "Then we try it in real music. You might move while you sing, call a line out across the room, or decide who you're singing to.",
  },
];

const faqItems = [
  {
    q: "Do I need to be any good already?",
    a: "No. I teach complete beginners and working performers.",
  },
  {
    q: "What if I'm really nervous?",
    a: "That's okay, a lot of people are. We start small, and you don't have to sing a whole song on day one.",
  },
  {
    q: "Can I book a one-off before an audition?",
    a: "Yes. Send me the song and the brief beforehand if you have them.",
  },
  {
    q: "I already have a teacher. Can I still come?",
    a: "Yes. Some people come while their teacher is away, or for help with one role. Tell me what you're working on together so I don't pull you in two directions.",
  },
  {
    q: "Do you teach children?",
    a: "Yes, from school age. A parent or guardian handles bookings, and notes can go to them too.",
  },
  {
    q: "What if music theatre isn't my thing?",
    a: "That's fine. We choose songs around you. Pop, choir parts, classical, whatever you want to sing.",
  },
  {
    q: "Do you record lessons?",
    a: "Sometimes, with your okay. I use the recording to write your notes, with help from an AI tool. You can say no, and you can ask me to delete a recording.",
  },
  {
    q: "Is it hands-on?",
    a: "Sometimes a hand on the back or a light push against your arm helps you feel something. I ask first, and no is always fine.",
  },
  {
    q: "My voice is hoarse or it hurts. Should I book?",
    a: "See your GP first if it hurts, or if hoarseness isn't clearing. I can work with you alongside their advice, but I can't diagnose a voice problem.",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Daniele Buatti",
  description:
    "Voice and piano lessons in Toorak, Melbourne, and online with vocal coach and music director Daniele Buatti. Auditions, music theatre, beginners and returning singers.",
  url: "https://www.danielebuatti.com/voice-piano-services",
  image: "https://www.danielebuatti.com/danielepianolaugh.jpeg",
  email: "info@danielebuatti.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "685 Toorak Road",
    addressLocality: "Toorak",
    addressRegion: "VIC",
    addressCountry: "AU",
  },
  areaServed: [
    { "@type": "Place", name: "Toorak, Melbourne" },
    { "@type": "Text", name: "Online" },
  ],
  priceRange: "$80-$100",
  makesOffer: [
    {
      "@type": "Offer",
      price: "80",
      priceCurrency: "AUD",
      itemOffered: { "@type": "Service", name: "45 minute voice and piano lesson" },
    },
    {
      "@type": "Offer",
      price: "100",
      priceCurrency: "AUD",
      itemOffered: { "@type": "Service", name: "60 minute voice and piano lesson" },
    },
  ],
};

const inlineLinkClass = "rounded-sm text-brand-primary underline underline-offset-4";

const anchorLinkClass = "group inline-flex items-center gap-2 text-base font-medium text-brand-dark";

const AnchorArrow = () => (
  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
);

const BookButton = () => (
  <a href="#book" className={primaryButton}>
    Book a lesson <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </a>
);

const VoicePianoServicesPage: React.FC = () => {
  const [duration, setDuration] = useState<LessonLength>("60");
  const currentOption = lessonLengths.find((o) => o.value === duration)!;

  useRouteMeta("/voice-piano-services");

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Page-local nav for this page's own sections, distinct from the site nav above it */}
      <div className="border-b border-border">
        <nav className="container flex h-12 items-center gap-7 text-sm font-medium" aria-label="On this page">
          {pageNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex h-full items-center text-brand-dark/70 transition-colors hover:text-brand-primary focus-visible:rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Hero */}
      <header
        id="lessons"
        className="container grid items-center gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pb-24"
      >
        <div>
          <h1 className="text-[44px] font-light leading-[1.02] text-brand-dark sm:text-6xl lg:text-7xl">
            I train voices <em className="italic text-brand-primary">from the body up.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Voice and piano lessons in Toorak, Melbourne, and online. My focus is embodiment: making sound from a centred, grounded place in your body.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <BookButton />
            <a href="#first-lesson" className={anchorLinkClass}>
              What a first lesson looks like <AnchorArrow />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            No audition and no term commitment. You don't need to have a song ready.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:mr-5">
          <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-secondary sm:-bottom-5 sm:-right-5" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lifted">
            <DynamicImage
              src="/danielepianolaugh.jpeg"
              alt="Daniele Buatti at the piano mid-performance"
              className="h-full w-full origin-top scale-[1.12] object-cover"
              style={{ objectPosition: "58% top" }}
              width={1086}
              height={724}
              priority
            />
          </div>
        </div>
      </header>

      {/* Credit strip */}
      <div className="border-y border-border bg-card/60">
        <p className="container py-8 text-lg leading-relaxed text-muted-foreground">
          Over 12 years in Melbourne music theatre as music director, répétiteur and vocal coach.{" "}
          <span className="font-serif text-xl italic text-brand-dark">Wicked. The Bodyguard. Into the Woods</span> at the VCA.
        </p>
      </div>

      {/* Where you're at */}
      <section className="container grid gap-10 py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:py-32">
        <div>
          <h2 className="text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl lg:sticky lg:top-32">Where you're at</h2>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {selfSelectCards.map(({ title, body, links, anchor }) => (
            <li key={title} className="grid gap-3 py-8 md:grid-cols-[1fr_1.4fr] md:gap-10 md:py-10">
              <h3 className="text-2xl font-light leading-tight text-brand-dark">{title}</h3>
              <div>
                <p className="text-[17px] leading-relaxed text-muted-foreground">{body}</p>
                {(links || anchor) && (
                  <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
                    {links?.map((link) => (
                      <ArrowLink key={link.to} to={link.to}>
                        {link.label}
                      </ArrowLink>
                    ))}
                    {anchor && (
                      <a href={anchor.href} className={anchorLinkClass}>
                        {anchor.label} <AnchorArrow />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* What a first lesson looks like */}
      <section id="first-lesson" className="-scroll-mt-4 bg-secondary/60">
        <div className="container py-20 lg:py-28">
          <h2 className="max-w-2xl text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">
            What a first lesson looks like
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {firstLessonSteps.map((step, index) => (
              <li key={step} className="border-t border-brand-dark/20 pt-5">
                <span className="font-serif text-3xl font-light text-brand-primary" aria-hidden="true">
                  {index + 1}
                </span>
                <p className="mt-3 text-lg leading-relaxed text-brand-dark/85">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-2xl font-serif text-2xl font-light italic leading-snug text-brand-dark md:text-3xl">
            It's not a test. It's a chance to meet and work out where to start.
          </p>
        </div>
      </section>

      {/* How the work goes: the page's centrepiece */}
      <section id="approach" className="-scroll-mt-4 bg-brand-dark text-brand-light">
        <div className="container py-20 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <h2 className="text-5xl font-light leading-[1.02] text-brand-light md:text-6xl lg:text-7xl">
                How I teach
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-brand-light/75">
                My teaching has its roots in yoga, Alexander Technique and Feldenkrais. The way I work is grounded in awareness, mindfulness and a lot of self-reflection.
              </p>
              <div className="mt-10 aspect-[4/3] overflow-hidden rounded-2xl lg:mt-14 lg:aspect-[4/5]">
                <DynamicImage
                  src="/danielecalmatpiano.jpeg"
                  alt="Daniele Buatti seated upright at the piano, playing"
                  className="h-full w-full origin-top-left scale-[1.08] object-cover"
                  style={{ objectPosition: "center 8%" }}
                  width={1419}
                  height={2048}
                />
              </div>
            </div>
            <ul className="divide-y divide-white/15 self-end border-y border-white/15">
              {approachCards.map(({ title, body }) => (
                <li key={title} className="py-8 lg:py-10">
                  <h3 className="text-3xl font-light leading-tight text-brand-light md:text-4xl">{title}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-light/75">{body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-14 flex flex-col items-start gap-8 lg:mt-20 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <p className="max-w-3xl font-serif text-2xl font-light italic leading-snug text-brand-light md:text-3xl">
              What we're working towards is a sound that feels connected, clear and embodied.
            </p>
            <div className="shrink-0">
              <BookButton />
            </div>
          </div>
        </div>
      </section>

      {/* Piano and kinesiology */}
      <div className="container grid gap-16 py-20 lg:grid-cols-2 lg:gap-0 lg:py-32">
        <section id="piano" className="scroll-mt-8 lg:pr-16">
          <h2 className="text-4xl font-light leading-[1.08] text-brand-dark">Piano lessons</h2>
          <div className="mt-6 max-w-xl space-y-5 text-[17px] leading-relaxed text-muted-foreground">
            <p>
              We work on reading, chords, and how your hands move. You'll learn how a chord is built, so you can find it from any note. We break pieces into small sections, so you know what to practise.
            </p>
            <p>
              If you're a singer or music director, we work on what you need in rehearsal. If you're new, we start with a few notes and you play something in the first lesson.
            </p>
          </div>
        </section>
        <section
          id="kinesiology"
          className="scroll-mt-8 border-t border-border pt-16 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0"
        >
          <h2 className="text-4xl font-light leading-[1.08] text-brand-dark">Kinesiology in lessons</h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            I'm also a kinesiologist, with a separate practice called Resonance Kinesiology. Sometimes a little of it helps in a lesson, like working with your balance, where your eyes are looking, or how you're holding your neck. I'll tell you what we're trying and why, and you can always say no. If you'd rather just sing, that's fine too.
          </p>
          <a
            href="https://kinesiology.danielebuatti.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-1.5 rounded-sm font-medium text-brand-primary"
          >
            Explore Resonance Kinesiology
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </section>
      </div>

      {/* Testimonials stay hidden while there are no real quotes */}
      <Testimonials />

      {/* About */}
      <section id="about" className="-scroll-mt-4 border-y border-border bg-card/60">
        <div className="container grid items-center gap-10 py-20 md:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
          <DynamicImage
            src="/headshot.jpeg"
            alt="Portrait of Daniele Buatti"
            className="aspect-square w-full max-w-md rounded-2xl object-cover"
            width={886}
            height={886}
          />
          <div>
            <h2 className="text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">About</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Hi, I'm Daniele. I'm a pianist, vocal coach and music director based in Melbourne. I've spent over 12 years in music theatre, and I work on school and community productions most years.
            </p>
            <p className="mt-6 max-w-2xl font-serif text-2xl font-light leading-snug text-brand-dark">
              I'm interested in what's going on underneath the sound. When the expression is honest and comes from the body, I find the sound follows.
            </p>
          </div>
        </div>
      </section>

      {/* Practical details beside the questions */}
      <div className="container grid gap-20 py-20 lg:grid-cols-[1fr_1.4fr] lg:py-32">
        <section id="practical" className="scroll-mt-8">
          <h2 className="text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">Practical</h2>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-7">
            <div>
              <dt className="text-muted-foreground">45 minutes</dt>
              <dd className="mt-1 font-serif text-4xl font-light text-brand-dark">$80</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">60 minutes</dt>
              <dd className="mt-1 font-serif text-4xl font-light text-brand-dark">$100</dd>
            </div>
          </dl>
          {/* Changes and cancellations policy hidden until the real policy is supplied. */}
          <ul className="mt-7 space-y-3 text-[17px] leading-relaxed text-brand-dark/80">
            <li>685 Toorak Road, Toorak. Online available.</li>
            <li>Voice and piano, from school age to professional.</li>
            <li>
              Questions: <a href="mailto:info@danielebuatti.com" className={inlineLinkClass}>info@danielebuatti.com</a>. Email is best.
            </li>
            <li>
              <Link to="/gift" className={inlineLinkClass}>
                Gift vouchers
              </Link>
            </li>
          </ul>
        </section>

        <section id="questions" className="scroll-mt-8">
          <h2 className="text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">Questions</h2>
          <Accordion type="single" collapsible className="mt-10 border-t border-border">
            {faqItems.map(({ q, a }) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="gap-6 py-5 text-left text-xl font-normal [text-wrap:pretty] text-brand-dark hover:text-brand-primary hover:no-underline">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="max-w-xl pb-6 text-[17px] leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>

      {/* Book: inline Cal.com embed */}
      <section id="book" className="-scroll-mt-4 bg-secondary/60">
        <div className="container py-20 lg:py-28">
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">Book a lesson</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Pick a time, no account needed. $80 for 45 minutes · $100 for 60 minutes.
              </p>
            </div>
            <div className="shrink-0">
              <LessonLengthPicker value={duration} onChange={setDuration} controls="lesson-calendar" />
            </div>
          </div>
          {/* Full container width (>1024px) for Cal.com's desktop layout: details, calendar and times side by side. */}
          <div
            key={duration}
            id="lesson-calendar"
            role="region"
            aria-label="Booking calendar"
            className="mt-10 rounded-3xl border border-border bg-background p-2 shadow-soft sm:p-4"
          >
            <CalEmbed calLink={currentOption.calLink} layout="month_view" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default VoicePianoServicesPage;
