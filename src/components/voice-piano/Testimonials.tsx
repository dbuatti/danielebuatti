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
    <section className="container mx-auto px-4 py-16 max-w-5xl">
      <h2 className="font-display text-3xl font-bold text-center mb-10">What people say</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {visible.map((t) => (
          <figure key={`${t.name}-${t.quote}`} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <blockquote className="text-base italic leading-relaxed text-brand-dark dark:text-brand-light">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 text-sm text-muted-foreground">
              <span className="font-medium text-brand-dark dark:text-brand-light">{t.name}</span>
              <span className="block">{t.context}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
