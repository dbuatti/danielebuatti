"use client";

import React, { useState } from "react";
import { Gift } from "lucide-react";
import CalEmbed from "@/components/CalEmbed";
import LessonLengthPicker from "@/components/voice-piano/LessonLengthPicker";
import { ArrowLink, PageHeader } from "@/components/editorial";
import { type LessonLength, lessonLengths } from "@/constants/lesson-lengths";
import { useRouteMeta } from "@/hooks/use-page-meta";

const VoicePianoBookingPage: React.FC = () => {
  useRouteMeta("/book-voice-piano");

  const [selectedDuration, setSelectedDuration] = useState<LessonLength>("45");
  const currentOption = lessonLengths.find((o) => o.value === selectedDuration)!;

  return (
    <div>
      <PageHeader
        eyebrow="Book a lesson"
        title={
          <>
            Performance &amp; <em className="italic text-brand-primary">musicianship</em> sessions
          </>
        }
        lede="Choose a lesson length, then pick a time that suits you. No account needed."
        className="pb-10 lg:pb-12"
      >
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <LessonLengthPicker value={selectedDuration} onChange={setSelectedDuration} controls="lesson-calendar" />
          <ArrowLink to="/voice-piano-services">What a first lesson looks like</ArrowLink>
        </div>
      </PageHeader>

      <section className="container pb-24 lg:pb-32">
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-border bg-secondary/20 p-4 text-sm leading-relaxed text-brand-dark/80">
          <Gift className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
          <p>
            <strong className="font-medium text-brand-dark">Have a gift voucher?</strong> Pick your time below,
            then email{" "}
            <a
              href="mailto:info@danielebuatti.com?subject=Gift%20voucher%20booking"
              className="text-brand-primary underline underline-offset-4"
            >
              info@danielebuatti.com
            </a>{" "}
            with your voucher code and I'll apply it to the booking.
          </p>
        </div>

        <div
          id="lesson-calendar"
          role="region"
          aria-label="Booking calendar"
          className="rounded-3xl border border-border bg-card p-2 shadow-soft sm:p-4"
          key={selectedDuration}
        >
          <CalEmbed calLink={currentOption.calLink} layout="month_view" />
        </div>
      </section>
    </div>
  );
};

export default VoicePianoBookingPage;
