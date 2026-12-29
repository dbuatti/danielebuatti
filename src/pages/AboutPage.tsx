"use client";

import React from "react";
import DynamicImage from "@/components/DynamicImage";
import { ArrowLink, CtaBand, PageHeader, SectionIntro } from "@/components/editorial";
import { useRouteMeta } from "@/hooks/use-page-meta";

const steps = [
  { title: "Thought", text: "Noticing what goes through your head when you sing or speak." },
  { title: "Intention", text: "Knowing what you want to say, and who you're saying it to." },
  { title: "Breath", text: "Breathing all the way out, and letting the next breath come in on its own." },
  { title: "Expression", text: "Making the sound without pushing, so it still feels like you." },
];

const gallery = [
  { src: "/greenroom.jpeg", alt: "Daniele Buatti at the Green Room Awards", position: "center" },
  { src: "/live-performance.jpeg", alt: "Daniele Buatti performing at the piano", position: "center 30%" },
  { src: "/tulips.jpeg", alt: "Daniele Buatti among the tulips", position: "22% center" },
];

const AboutPage: React.FC = () => {
  useRouteMeta("/about");

  return (
    <div>
      <PageHeader
        eyebrow="About"
        title={
          <>
            Daniele <em className="italic text-brand-primary">Buatti</em>
          </>
        }
        lede="I'm a pianist, music director and vocal coach in Melbourne. My teaching is centred on embodiment."
        image={{ src: "/daniele simple.jpeg", alt: "Portrait of Daniele Buatti", position: "center 30%" }}
      />

      {/* Story */}
      <section className="border-y border-border bg-card/60">
        <div className="container grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
          <div>
            <p className="eyebrow">The story so far</p>
            <p className="mt-6 font-serif text-3xl md:text-4xl font-light leading-[1.2] text-brand-dark">
              “The voice can't be separated from the body it lives in.”
            </p>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-brand-dark/80">
            <p>
              I've worked in music theatre for over 12 years, as a music director, pianist, arranger, vocal coach and
              teacher.
            </p>
            <p>
              Over that time I got more and more interested in what's going on underneath the sound. That led me to train
              in kinesiology, and I now run a separate practice called Resonance Kinesiology.
            </p>
            <p>
              In lessons, my focus is on making sound from a centred, grounded place, so it feels connected, clear and
              embodied. When the expression is honest and comes from the body, I find the sound follows.
            </p>
            <p>
              My teaching has its roots in yoga, Alexander Technique and Feldenkrais. The way I work is grounded in
              awareness, mindfulness and a lot of self-reflection.
            </p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="container py-24 lg:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionIntro eyebrow="How I teach" title="Four things we come back to">
            They look a little different for each person.
          </SectionIntro>
          <ArrowLink to="/coaching" className="shrink-0">
            More about my coaching
          </ArrowLink>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-brand-dark/15 pt-6">
              <span className="font-serif text-sm text-brand-primary">0{i + 1}</span>
              <h3 className="mt-3 text-2xl font-light text-brand-dark">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Gallery */}
      <section className="container pb-24 lg:pb-32" aria-label="Photos">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {gallery.map((g, i) => (
            <div key={g.src} className={i === 1 ? "sm:translate-y-10" : undefined}>
              <div className="overflow-hidden rounded-2xl bg-secondary">
                <DynamicImage
                  src={g.src}
                  alt={g.alt}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out-expo hover:scale-[1.04]"
                  style={{ objectPosition: g.position }}
                  width={500}
                  height={625}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Say hello"
        title="Get in touch"
        text="If you'd like to talk about lessons, a show, or anything else, send me a message."
        primary={{ label: "Contact me", to: "/contact" }}
        secondary={{ label: "Book a lesson", to: "/voice-piano-services#book" }}
      />
    </div>
  );
};

export default AboutPage;
