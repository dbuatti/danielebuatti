"use client";

import React, { useState, useEffect } from "react";
import SeoStructuredData from "@/components/SeoStructuredData";
import DynamicImage from "@/components/DynamicImage";
import ITServiceBanner from "@/components/ITServiceBanner";
import KinesiologyBanner from "@/components/KinesiologyBanner";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Mail, Music, ShoppingBag, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import CalEmbed from "@/components/CalEmbed";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { serviceLinks } from "@/constants/navigation";
import { testimonials } from "@/constants/testimonials";
import { cn } from "@/lib/utils";
import { useRouteMeta } from "@/hooks/use-page-meta";
import WhatsOn from "@/components/WhatsOn";

const credits = [
  "Wicked",
  "The Bodyguard",
  "Into the Woods · VCA",
  "Beetlejuice",
  "Heathers",
  "A Chorus Line",
  "Legally Blonde",
  "Mary Poppins",
  "Shrek",
  "Madiba the Musical",
  "Paw Patrol Live",
];

const expertise = [
  { title: "Voice & Piano", text: "Technique, songs, theory and audition prep." },
  { title: "Body & Breath", text: "How you stand, how you breathe, and where you hold tension when you sing." },
  { title: "Presence & Communication", text: "Public speaking, on-camera work, and staying grounded while people are watching." },
];

const audiences = [
  { label: "Singers & Musicians", desc: "Beginners through to working performers" },
  { label: "Public Speakers", desc: "Speeches and presentations" },
  { label: "Film & Streaming", desc: "Voice and acting for camera" },
  { label: "Teachers & Directors", desc: "Piano skills for rehearsals" },
];

const reasons = [
  { title: "Voice and body together", text: "We work on how you stand and breathe as well as the song." },
  { title: "Real songs", text: "We try everything in the music you're working on." },
  { title: "Notes to take home", text: "After a lesson I email you what to practise." },
  { title: "All levels", text: "I teach complete beginners and working performers." },
];

const SectionIntro = ({ eyebrow, title, children, className }: { eyebrow: string; title: React.ReactNode; children?: React.ReactNode; className?: string }) => (
  <div className={cn("max-w-2xl", className)}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 className="mt-4 text-4xl md:text-5xl font-light leading-[1.08] text-brand-dark">{title}</h2>
    {children && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</p>}
  </div>
);

const LandingPageV4: React.FC = () => {
  useRouteMeta("/");

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    setCount(api.scrollSnapList().length);
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="relative">
      <SeoStructuredData />

      {/* Floating enquiry button on mobile */}
      <Link
        to="/contact"
        aria-label="Make an enquiry"
        className="fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-dark text-brand-light shadow-lifted md:hidden"
      >
        <Mail className="h-6 w-6" />
      </Link>

      {/* 1. HERO */}
      <section className="container grid items-center gap-12 pb-20 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:pb-28">
        <div>
          <p className="eyebrow">Melbourne &middot; Studio &amp; stage</p>
          <h1 className="mt-5 text-[52px] leading-[0.98] sm:text-7xl lg:text-[88px] font-light text-brand-dark">
            Daniele <em className="italic text-brand-primary">Buatti</em>
          </h1>
          <p className="mt-6 text-base md:text-lg font-medium text-brand-dark/80">
            Pianist &middot; Vocal Coach &middot; Music Director &middot; Embodiment Practitioner
          </p>
          <p className="mt-5 max-w-xl text-lg md:text-xl leading-relaxed text-muted-foreground">
            I teach voice and piano, play for shows and events, and help people make sound from a centred, grounded place.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="h-14 rounded-full bg-brand-primary px-8 text-base text-white shadow-soft hover:bg-brand-primary/90">
                  Book a discovery call
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl h-[90vh] p-0">
                <DialogTitle className="sr-only">Book a discovery call</DialogTitle>
                <CalEmbed calLink="danielebuatti/30min" fill />
              </DialogContent>
            </Dialog>
            <Link to="/contact" className="group inline-flex items-center gap-2 text-base font-medium text-brand-dark">
              Make an enquiry
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:mr-5">
          <div className="absolute -bottom-3 -right-3 sm:-bottom-5 sm:-right-5 h-full w-full rounded-2xl bg-secondary" aria-hidden="true" />
          <DynamicImage
            src="/headshot.jpeg"
            alt="Daniele Buatti"
            className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-lifted"
            width={600}
            height={750}
            priority
          />
        </div>
      </section>

      {/* 1b. CREDITS */}
      <section aria-label="Selected credits" className="border-t border-border py-6">
        <div className="container flex items-center gap-8">
          <p className="hidden shrink-0 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground md:block">
            Selected credits
          </p>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[...credits, ...credits].map((c, i) => (
                <li
                  key={`${c}-${i}`}
                  aria-hidden={i >= credits.length ? true : undefined}
                  className="flex items-center gap-10 whitespace-nowrap pr-10 font-serif text-xl font-light italic text-brand-dark/75"
                >
                  {c}
                  <span className="h-1 w-1 rounded-full bg-brand-primary/60" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 1c. WHAT I'M UP TO */}
      <WhatsOn variant="preview" />

      {/* 2. EXPERTISE */}
      <section className="border-y border-border bg-card/60">
        <div className="container py-20 lg:py-28">
          <SectionIntro eyebrow="Voice · Body · Presence" title="What I teach" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
            {expertise.map((item, i) => (
              <li key={item.title} className="border-t border-brand-dark/15 pt-6">
                <span className="font-serif text-sm text-brand-primary">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-light text-brand-dark">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. WAYS TO WORK TOGETHER */}
      <section className="container py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro eyebrow="Work with me" title="Ways to work together" />
          <Link to="/book-voice-piano" className="group inline-flex items-center gap-2 font-medium text-brand-dark">
            Check lesson availability
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {serviceLinks.map((s) => (
            <li key={s.href} className="bg-card">
              <Link to={s.href} className="group flex h-full flex-col gap-6 p-7 transition-colors hover:bg-secondary/60">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-brand-dark/70 transition-colors group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-white">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-brand-dark/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-normal text-brand-dark">{s.name}</h3>
                  <p className="mt-1.5 text-[15px] text-muted-foreground">{s.description}</p>
                </div>
              </Link>
            </li>
          ))}
          <li className="bg-brand-dark sm:col-span-2 lg:col-span-3">
            <Link to="/contact" className="group flex h-full flex-col justify-between gap-6 p-7 text-brand-light">
              <p className="eyebrow text-[hsl(325_72%_72%)]">Not sure where to start?</p>
              <div>
                <h3 className="text-xl font-normal text-brand-light">Tell me what you're working on</h3>
                <span className="mt-3 inline-flex items-center gap-2 text-[15px] text-brand-light/80 group-hover:text-brand-light transition-colors">
                  Get in touch <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        </ul>
      </section>

      {/* 4. CLIENT FEEDBACK */}
      <section className="bg-brand-dark text-brand-light">
        <div className="container py-20 lg:py-28">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-[hsl(325_72%_72%)]">Client feedback</p>
              <h2 className="mt-4 text-4xl md:text-5xl font-light text-brand-light">Stories from the studio and stage</h2>
            </div>
            <div className="hidden md:flex gap-2">
              <Button variant="outline" size="icon" onClick={() => api?.scrollPrev()} aria-label="Previous testimonial" className="h-11 w-11 rounded-full border-white/20 bg-transparent text-brand-light hover:bg-white/10 hover:text-brand-light">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => api?.scrollNext()} aria-label="Next testimonial" className="h-11 w-11 rounded-full border-white/20 bg-transparent text-brand-light hover:bg-white/10 hover:text-brand-light">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <Carousel opts={{ align: "start", loop: true }} plugins={[WheelGesturesPlugin()]} setApi={setApi} className="mt-12 w-full">
            <CarouselContent className="-ml-5 items-stretch">
              {testimonials.map((t) => (
                <CarouselItem key={t.author} className="flex pl-5 md:basis-1/2 lg:basis-1/3">
                  <figure className="flex w-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-9">
                    <blockquote>
                      <span className="block font-serif text-5xl leading-none text-brand-primary" aria-hidden="true">&ldquo;</span>
                      <p className="mt-2 font-serif text-xl font-light italic leading-relaxed text-brand-light/90">{t.quote}</p>
                    </blockquote>
                    <figcaption className="mt-8 border-t border-white/10 pt-5">
                      <p className="font-medium text-brand-light">{t.author}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-brand-light/50">{t.title}</p>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="mt-4 flex justify-center gap-1">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                className="flex h-11 items-center justify-center px-1.5"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={current === i}
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    current === i ? "w-8 bg-brand-primary" : "w-1.5 bg-white/25 hover:bg-white/40",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. APPROACH */}
      <section className="container grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <DynamicImage
          src="/pinkcarpet.jpg"
          alt="Daniele Buatti on the red carpet"
          className="aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-lifted"
          width={600}
          height={750}
        />
        <div>
          <SectionIntro eyebrow="Why work with me" title="How I teach" />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>My focus is embodiment. We get you grounded first, then work towards a sound that feels connected and clear.</p>
            <p>
              I've spent over 12 years in music theatre as a music director, pianist and vocal coach. My teaching has its
              roots in yoga, Alexander Technique and Feldenkrais.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-l-2 border-brand-primary/60 pl-4">
                <dt className="font-medium text-brand-dark">{r.title}</dt>
                <dd className="mt-1 text-[15px] text-muted-foreground">{r.text}</dd>
              </div>
            ))}
          </dl>

          <Link to="/coaching" className="group mt-10 inline-flex items-center gap-2 font-medium text-brand-dark">
            Read more about my coaching
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* 6. WHO I WORK WITH */}
      <section className="border-y border-border bg-secondary/50">
        <div className="container py-16 lg:py-20">
          <p className="eyebrow text-center">Who I work with</p>
          <ul className="mt-10 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {audiences.map((a) => (
              <li key={a.label} className="px-4 text-center">
                <p className="font-serif text-xl md:text-2xl font-light text-brand-dark">{a.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. FEATURES: live piano + store */}
      <section className="container grid gap-6 py-20 lg:grid-cols-[1.35fr_1fr] lg:py-28">
        <Link
          to="/live-piano-services"
          className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl bg-black p-8 md:p-12 text-white"
        >
          <div className="absolute inset-0 bg-[url('/blacktie.avif')] bg-cover bg-center opacity-50 grayscale transition-all duration-1000 ease-out-expo group-hover:scale-105 group-hover:grayscale-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
          <div className="relative">
            <div className="flex items-center gap-2 text-yellow-500">
              <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.25em]">Signature service</span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl font-light leading-tight text-white">
              Live Piano <em className="italic text-yellow-500">&amp;</em> Vocals
            </h2>
            <p className="mt-4 max-w-md text-lg font-light leading-relaxed text-white/70">
              Live piano and vocals for weddings, galas and private parties. Get in touch for a quote.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-yellow-500">
              Enter the gallery <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        <Link
          to="/store"
          className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12 transition-shadow duration-500 hover:shadow-lifted"
        >
          <div className="absolute inset-0 bg-[url('/sheetmusic.png')] bg-cover bg-center opacity-[0.06] transition-transform duration-1000 ease-out-expo group-hover:scale-105" />
          <div className="relative flex items-center gap-2 text-brand-primary">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.22em]">Digital store</span>
          </div>
          <div className="relative">
            <Music className="h-9 w-9 text-brand-primary" aria-hidden="true" />
            <h2 className="mt-5 text-4xl font-light leading-tight text-brand-dark">
              Professional <em className="italic">sheet music</em>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Piano arrangements and vocal scores. The PDFs come to you by email.
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-medium text-brand-dark group-hover:text-brand-primary transition-colors">
              Browse the store <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>

      {/* 8. OTHER PRACTICES */}
      <section className="container pb-24 lg:pb-32">
        <SectionIntro eyebrow="Beyond the studio" title="Other practices" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <KinesiologyBanner />
          <ITServiceBanner />
        </div>
      </section>
    </div>
  );
};

export default LandingPageV4;
