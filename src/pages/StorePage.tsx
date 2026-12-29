"use client";

import type { Arrangement } from '@/types/arrangement';
import React, { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { ArrangementCard } from '@/components/store/ArrangementCard';
import { CartDrawer } from '@/components/store/CartDrawer';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Search, X } from 'lucide-react';
import { toast } from 'sonner';
import { useSearchParams } from 'react-router-dom';
import StoreStructuredData from '@/components/store/StoreStructuredData';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLink, PageHeader } from '@/components/editorial';
import { outlineButton } from '@/lib/button-styles';
import { useRouteMeta } from "@/hooks/use-page-meta";

const faqs = [
  {
    question: "How do I receive my sheet music after purchase?",
    answer: "Immediately after a successful checkout via Stripe, you will receive an automated email containing secure download links for your PDF scores and any included secondary files (like instrumental parts or audio tracks)."
  },
  {
    question: "Are these arrangements suitable for professional performance?",
    answer: "Yes. Every arrangement in the store is crafted by Daniele Buatti, a professional Music Director and Pianist, with performance practicality and musical integrity in mind. They are used regularly in professional musical theatre and cabaret settings."
  },
  {
    question: "Can I request a transposition of an existing arrangement?",
    answer: "Absolutely. If you need a specific arrangement in a different key, please use the contact form to send an inquiry. Custom transpositions are usually processed within 48 hours for a small additional fee."
  },
  {
    question: "What is included in a 'Digital Download'?",
    answer: "Most downloads include a full Piano/Vocal score in PDF format. Some arrangements also include separate instrumental parts or rehearsal backing tracks where specified in the item details."
  }
];

const storeFacts = [
  {
    title: "Written by a working pianist",
    body: "I've spent over 12 years as a music director and pianist, and I write these to be played.",
  },
  {
    title: "Sent straight away",
    body: "Your PDF download links arrive by email once you've checked out.",
  },
  {
    title: "Secure checkout",
    body: "Payments go through Stripe, which takes all the major credit cards.",
  },
];

const StoreFaqSection: React.FC = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="container grid gap-10 pb-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20 lg:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <h2 className="text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">Questions</h2>
      <Accordion type="single" collapsible className="w-full border-t border-border">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="gap-6 py-5 text-left text-xl font-normal text-brand-dark [text-wrap:pretty] hover:text-brand-primary hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-xl pb-6 text-[17px] leading-relaxed text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

const StorePage: React.FC = () => {
  useRouteMeta("/store");

  const [arrangements, setArrangements] = useState<Arrangement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [instrumentFilter, setInstrumentFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get('success')) {
      toast.success('Purchase successful! Check your email for download links.', {
        duration: 10000,
      });
    }
    if (searchParams.get('canceled')) {
      toast.error('Checkout canceled.');
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchArrangements = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('arrangements')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false });

      if (error) {
        toast.error('Failed to load arrangements');
      } else {
        setArrangements(data || []);
      }
      setIsLoading(false);
    };

    fetchArrangements();
  }, []);

  const filteredArrangements = arrangements.filter(arr => {
    const matchesSearch = arr.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         arr.composer?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesInstrument = instrumentFilter === 'all' || arr.instrumentation?.includes(instrumentFilter);
    const matchesDifficulty = difficultyFilter === 'all' || arr.difficulty === difficultyFilter;
    
    return matchesSearch && matchesInstrument && matchesDifficulty;
  });

  const instruments = Array.from(new Set(arrangements.map(a => a.instrumentation).filter((x): x is string => Boolean(x))));
  const difficulties = Array.from(new Set(arrangements.map(a => a.difficulty).filter((x): x is string => Boolean(x))));

  const resetFilters = () => {
    setSearchTerm('');
    setInstrumentFilter('all');
    setDifficultyFilter('all');
  };

  return (
    <div>
      <StoreStructuredData arrangements={arrangements} />
      <PageHeader
        eyebrow="Store"
        title={<>Sheet music, <em className="italic text-brand-primary">ready to play.</em></>}
        lede="Piano transcriptions and vocal arrangements by Daniele Buatti. You get the PDF by email as soon as you've paid."
        className="pb-10 lg:pb-14"
      />
      <section className="container pb-20 lg:pb-28" aria-label="Arrangements">
        <div className="mb-10 grid gap-3 border-y border-border py-5 md:grid-cols-[2fr_1fr_1fr_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-dark/40" aria-hidden="true" />
            <Input
              aria-label="Search arrangements by title or composer"
              placeholder="Search by title or composer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-12 h-12 border-border bg-card text-base"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-dark/40 hover:text-brand-primary transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          <Select value={instrumentFilter} onValueChange={setInstrumentFilter}>
            <SelectTrigger aria-label="Filter by instrument" className="h-12 border-border bg-card">
              <SelectValue placeholder="Instrumentation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All instruments</SelectItem>
              {instruments.map(inst => (
                <SelectItem key={inst} value={inst}>{inst}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <SelectTrigger aria-label="Filter by difficulty" className="h-12 border-border bg-card">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All difficulties</SelectItem>
              {difficulties.map(diff => (
                <SelectItem key={diff} value={diff}>{diff}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <CartDrawer />
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32" role="status">
            <Loader2 className="mb-4 h-8 w-8 animate-spin text-brand-primary" aria-hidden="true" />
            <p className="text-muted-foreground">Loading arrangements...</p>
          </div>
        ) : filteredArrangements.length === 0 ? (
          <div className="max-w-xl py-16">
            <h2 className="text-3xl font-light text-brand-dark">No arrangements found</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
              Nothing matches that search. Try clearing the filters, or ask me if you're after something specific.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button type="button" onClick={resetFilters} className={outlineButton}>
                Clear all filters
              </button>
              <ArrowLink to="/contact">Get in touch</ArrowLink>
            </div>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-muted-foreground" aria-live="polite">
              Showing {filteredArrangements.length} of {arrangements.length} arrangement{arrangements.length === 1 ? '' : 's'}
            </p>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArrangements.map((arr) => (
                <ArrangementCard key={arr.id} arrangement={arr} />
              ))}
            </div>
          </>
        )}

      </section>

      <section className="border-y border-border bg-secondary/60">
        <div className="container py-20 lg:py-28">
          <h2 className="max-w-2xl text-4xl font-light leading-[1.08] text-brand-dark md:text-5xl">About the scores</h2>
          <dl className="mt-12 grid gap-8 md:grid-cols-3">
            {storeFacts.map(({ title, body }) => (
              <div key={title} className="border-t border-brand-dark/20 pt-5">
                <dt className="font-serif text-2xl font-light text-brand-dark">{title}</dt>
                <dd className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container py-20 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-light leading-[1.08] text-brand-dark">Can't find what you need?</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
            I also write custom arrangements and transcriptions, in your key and for your instruments. It might be an audition cut or a full ensemble score. Tell me what you're after and I'll send you a quote.
          </p>
          <ArrowLink to="/contact" className="mt-6">Ask about a custom arrangement</ArrowLink>
        </div>
      </section>

      <StoreFaqSection />
    </div>
  );
};

export default StorePage;
