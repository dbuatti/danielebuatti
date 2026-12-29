"use client";

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DynamicImage from "@/components/DynamicImage";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CalEmbed from "@/components/CalEmbed";
import Testimonials from "@/components/voice-piano/Testimonials";
import { useRouteMeta } from "@/hooks/use-page-meta";
import { ArrowRight, Eye, Mic, Piano, Sparkles, Theater } from "lucide-react";
import { cn } from "@/lib/utils";

type Duration = "45" | "60";
const durationOptions: { value: Duration; label: string; calLink: string }[] = [
  { value: "45", label: "45 minutes", calLink: "danielebuatti/voice-and-piano-coaching-45" },
  { value: "60", label: "60 minutes", calLink: "danielebuatti/voice-and-piano-coaching-60" },
];

const pageNav = [
  { label: "Lessons", href: "#lessons" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
  { label: "Book", href: "#book" },
];

const selfSelectCards = [
  {
    icon: Theater,
    title: "Prepping something.",
    body: "Audition, callback, exam, opening night. We choose the cut, work out what you want in the song, and build technique that holds when your heart rate is up. If it's on Friday, we go straight to the song.",
    links: [
      { label: "Audition Cut Playthrough", to: "/audition-cut-playthrough" },
      { label: "AMEB Accompanying", to: "/ameb-accompanying" },
    ],
  },
  {
    icon: Eye,
    title: "It's there until someone's watching.",
    body: "You can sing it at home. Then there's a panel, or you start listening to yourself, and it goes. We work on that directly: where your attention goes, what your body does, and what you're trying to say.",
  },
  {
    icon: Sparkles,
    title: "In a show right now.",
    body: "Track mapping, belt stamina, and keeping the voice going across a run. If something has started gripping, bring it in early.",
  },
  {
    icon: Mic,
    title: "Singing because you want to.",
    body: "Coming back after years away, singing in a choir, or starting from scratch. No performance agenda and nothing to catch up on.",
  },
  {
    icon: Piano,
    title: "Piano.",
    body: "Absolute beginners, and singers, teachers and music directors who need to play for a room.",
    anchor: { label: "Piano", href: "#piano" },
  },
];

const firstLessonSteps = [
  "We talk about what you've brought and what you want from it.",
  "We get you standing, breathing and making some easy sound.",
  "You sing or play something. Half a song is fine.",
  "You leave with one or two things to work on, and notes by email.",
];

const approachCards = [
  {
    title: "Ground before sound.",
    body: "We usually start with how you're standing and how breath is arriving. A lot of the vocal problems I see begin with something the body is holding.",
  },
  {
    title: "Say it before you sing it.",
    body: "When you know what you want from the line, breath and pitch often have less to fight. So we work on the thought as well as the note.",
  },
  {
    title: "We build the imagery together.",
    body: "If a picture works for you, it goes in your notes and we use it again. If it doesn't, we drop it.",
  },
  {
    title: "Written notes after your lesson.",
    body: "What we found, what changed and what to practise, usually emailed the same day. Nobody remembers what I said on a Tuesday.",
  },
];

const faqItems = [
  {
    q: "Do I need to be any good already?",
    a: "No. I teach complete beginners and working performers.",
  },
  {
    q: "What if I'm really nervous?",
    a: "Tell me, or don't, and we'll start small. You don't have to sing a whole song on day one.",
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

const smallLinkClass =
  "inline-flex items-center gap-1 text-xs font-medium text-brand-primary underline-offset-4 hover:underline focus-visible:rounded-sm";

const BookButton = ({ className = "", children = "Book a lesson" }: { className?: string; children?: React.ReactNode }) => (
  <Button asChild size="lg" className={cn("h-14 px-8 text-base font-bold rounded-full bg-brand-primary hover:bg-brand-primary/90 text-brand-light gap-2 shadow-soft transition-transform hover:scale-105", className)}>
    <a href="#book">
      {children} <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  </Button>
);

const VoicePianoServicesPage: React.FC = () => {
  const [duration, setDuration] = useState<Duration>("60");
  const currentOption = durationOptions.find((o) => o.value === duration)!;

  useRouteMeta("/voice-piano-services");

  return (
    <div className="min-h-screen bg-background dark:bg-brand-dark text-brand-dark dark:text-brand-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Page-local nav for this page's own sections, distinct from the site nav above it */}
      <div className="border-b border-brand-secondary bg-brand-light dark:bg-brand-dark">
        <nav className="container mx-auto px-4 flex items-center justify-center gap-6 h-11 text-sm font-medium" aria-label="On this page">
          {pageNav.map((item) => (
            <a key={item.href} href={item.href} className="text-brand-dark/70 dark:text-brand-light/70 hover:text-brand-primary transition-colors focus-visible:rounded-sm">
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div>
        {/* Hero */}
        <section id="lessons" className="container mx-auto px-4 pt-5 pb-10 sm:pt-16 sm:pb-12 max-w-3xl text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 sm:mb-6">
            I train voices from the body up.
          </h1>
          <p className="text-base sm:text-lg text-brand-dark/80 dark:text-brand-light/80 leading-relaxed mb-5 sm:mb-8 max-w-2xl mx-auto">
            Voice and piano lessons in Toorak, Melbourne, and online. A lot of singing teaching starts with the sound. I work one level down, on the conditions the sound comes from: how you're standing, how breath arrives, and what you actually want to say when you open your mouth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
            <BookButton />
            <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base rounded-full border-2 border-brand-secondary text-brand-dark dark:text-brand-light hover:text-brand-dark dark:hover:text-brand-light hover:bg-brand-secondary/10 dark:hover:bg-brand-dark/50">
              <a href="#first-lesson">What a first lesson looks like</a>
            </Button>
          </div>
          <p className="text-xs text-brand-dark/60 dark:text-brand-light/60">
            No audition, no term commitment. Bring a song, or bring nothing.
          </p>
        </section>

        <div className="max-w-4xl mx-auto px-4 mb-4">
          <DynamicImage
            src="/danielepianolaugh.jpeg"
            alt="Daniele Buatti at the piano mid-performance"
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-soft"
            width={1400}
            height={800}
          />
        </div>

        {/* Credit strip */}
        <div className="border-y border-brand-secondary bg-secondary dark:bg-brand-dark-alt/30 py-3">
          <p className="text-center text-xs md:text-sm text-brand-dark/70 dark:text-brand-light/70 px-4">
            Over 12 years in Melbourne music theatre as music director, répétiteur and vocal coach. <span className="font-semibold">Wicked. The Bodyguard. Into the Woods</span> at the VCA.
          </p>
        </div>

        {/* Where you're at */}
        <section className="container mx-auto px-4 py-16 max-w-5xl">
          <h2 className="sr-only">Where you're at</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {selfSelectCards.map(({ icon: Icon, title, body, links, anchor }) => (
              <Card key={title} className="bg-brand-light dark:bg-brand-dark shadow-soft border-brand-secondary p-6 hover:shadow-lifted hover:border-brand-primary/40 transition-all duration-300">
                <CardContent className="p-0 space-y-3">
                  <div className="flex items-center gap-2.5 text-brand-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-brand-dark dark:text-brand-light">{title}</h3>
                  </div>
                  <p className="text-sm text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">{body}</p>
                  {links && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                      {links.map((link) => (
                        <Link key={link.to} to={link.to} className={smallLinkClass}>
                          {link.label} <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                  {anchor && (
                    <div className="pt-1">
                      <a href={anchor.href} className={smallLinkClass}>
                        {anchor.label} <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* What a first lesson looks like */}
        <section id="first-lesson" className="container mx-auto px-4 py-16 max-w-5xl">
          <h2 className="font-display text-3xl font-bold text-center mb-10">What a first lesson looks like</h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {firstLessonSteps.map((step, index) => (
              <li key={step} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-sm font-semibold text-brand-primary" aria-hidden="true">
                  {index + 1}
                </span>
                <p className="text-sm text-brand-dark/80 dark:text-brand-light/80 leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center text-base font-medium max-w-xl mx-auto">
            It isn't a test. I'm listening for the one thing that will help most.
          </p>
        </section>

        {/* How the work goes */}
        <section id="approach" className="bg-secondary dark:bg-brand-dark-alt/30 py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-display text-3xl font-bold text-center mb-10">How the work goes</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {approachCards.map(({ title, body }) => (
                <div key={title} className="text-center">
                  <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
                  <p className="text-sm text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-base font-medium max-w-xl mx-auto mb-8">
              Things often shift inside a single lesson. They settle over weeks. I'll tell you which one is happening.
            </p>
            <div className="flex justify-center">
              <BookButton />
            </div>
          </div>
        </section>

        {/* Piano */}
        <section id="piano" className="container mx-auto px-4 py-16 max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-center mb-6">Piano, for the room you're in.</h2>
          <div className="space-y-4 text-base text-brand-dark/80 dark:text-brand-light/80 leading-relaxed text-center max-w-2xl mx-auto">
            <p>
              We work on reading, chords, and how your hands move. You'll learn how a chord is built, so you can find it from any note instead of memorising shapes. We break pieces into small sections, so practice has somewhere to start.
            </p>
            <p>
              If you're a singer or music director, we work on what you need in rehearsal. If you're new, we start with a few notes and you play something in the first lesson.
            </p>
          </div>
        </section>

        {/* Kinesiology */}
        <section id="kinesiology" className="border-t border-border/60">
          <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold mb-6">Why it starts in the body</h2>
            <p className="text-base text-brand-dark/80 dark:text-brand-light/80 leading-relaxed mb-6">
              I'm also a kinesiologist, with a separate practice called Resonance Kinesiology. Some of that thinking comes into lessons in small ways: balance, where your eyes go, how you're holding your neck. I'll tell you what we're trying and why, and you can always say no. If you'd rather just sing, we just sing.
            </p>
            <a
              href="https://kinesiology.danielebuatti.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-brand-primary hover:underline"
            >
              Explore Resonance Kinesiology <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Testimonials stay hidden while there are no real quotes */}
        <Testimonials />

        {/* About */}
        <section id="about" className="container mx-auto px-4 py-16 max-w-2xl">
          <div className="flex flex-col items-center text-center">
            <DynamicImage
              src="/headshot.jpeg"
              alt="Portrait of Daniele Buatti"
              className="w-28 h-28 rounded-full object-cover mb-6 shadow-soft"
              width={112}
              height={112}
            />
            <h2 className="font-display text-3xl font-bold mb-6">About</h2>
            <p className="text-base text-brand-dark/80 dark:text-brand-light/80 leading-relaxed mb-4">
              Hi, I'm Daniele. I'm a pianist, vocal coach and music director based in Melbourne. I've spent over 12 years in music theatre, and I work on school and community productions most years.
            </p>
            <p className="text-base text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">
              What I care about most is the moment a song stops being an exercise and starts being something you actually mean. It's the part I find most rewarding to work on.
            </p>
          </div>
        </section>

        {/* Practical */}
        <section id="practical" className="bg-secondary dark:bg-brand-dark-alt/30 py-16">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-center mb-8">Practical</h2>
            <ul className="space-y-2.5 text-center text-sm text-brand-dark/80 dark:text-brand-light/80">
              <li>685 Toorak Road, Toorak. Online available.</li>
              <li className="font-semibold text-brand-dark dark:text-brand-light">45 minutes $80. 60 minutes $100.</li>
              <li>Voice and piano, from school age to professional.</li>
              {/* Changes and cancellations policy hidden until the real policy is supplied. */}
              <li>
                Questions: <a href="mailto:info@danielebuatti.com" className="rounded-sm text-brand-primary underline underline-offset-4">info@danielebuatti.com</a>. Email is best.
              </li>
              <li>
                <Link to="/gift" className="rounded-sm font-medium text-brand-primary underline underline-offset-4">
                  Gift vouchers
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="questions" className="container mx-auto px-4 py-16 max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-center mb-8">Questions</h2>
          <Accordion type="single" collapsible>
            {faqItems.map(({ q, a }) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left text-sm font-semibold">{q}</AccordionTrigger>
                <AccordionContent className="text-sm text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Book: inline Cal.com embed */}
        <section id="book" className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-center mb-2">Book a lesson</h2>
            <p className="text-center text-sm text-brand-dark/60 dark:text-brand-light/60 mb-8">
              Pick a time, no account needed. $80 for 45 minutes · $100 for 60 minutes.
            </p>
            <div className="flex justify-center gap-3 mb-8">
              {durationOptions.map((opt) => (
                <Button
                  key={opt.value}
                  onClick={() => setDuration(opt.value)}
                  variant={duration === opt.value ? "default" : "outline"}
                  className={duration === opt.value ? "bg-brand-primary text-brand-light" : "border-brand-primary text-brand-primary"}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>
          {/* Wide enough (>1024px) for Cal.com's desktop layout: details, calendar and times side by side. */}
          <div key={duration} className="mx-auto max-w-6xl">
            <CalEmbed calLink={currentOption.calLink} layout="month_view" />
          </div>
        </section>
      </div>
    </div>
  );
};

export default VoicePianoServicesPage;
