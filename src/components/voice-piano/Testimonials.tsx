"use client";

import React from "react";

export interface VoicePianoTestimonial {
  quote: string;
  name: string;
  context: string;
}

// Up to three real quotes. Keep each quote to two sentences maximum.
// The section does not render while this list is empty.
const voicePianoTestimonials: VoicePianoTestimonial[] = [];

interface TestimonialsProps {
  items?: VoicePianoTestimonial[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ items = voicePianoTestimonials }) => {
  const visible = items
    .filter((t) => t.quote.trim() && t.name.trim() && t.context.trim())
    .slice(0, 3);

  if (visible.length === 0) return null;

  return (
    <section className="container py-20 lg:py-28">
      <h2 className="mb-12 text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">What people say</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {visible.map((t) => (
          <figure key={`${t.name}-${t.quote}`} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <blockquote className="font-serif text-xl font-light leading-snug text-brand-dark">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 text-sm text-muted-foreground">
              <span className="font-medium text-brand-dark">{t.name}</span>
              <span className="block">{t.context}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
