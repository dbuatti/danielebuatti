"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { type LessonLength, lessonLengths } from "@/constants/lesson-lengths";

interface LessonLengthPickerProps {
  value: LessonLength;
  onChange: (value: LessonLength) => void;
  // id of the calendar region the picker switches.
  controls: string;
}

// Pill switch for lesson length, shared by the lessons and booking pages.
const LessonLengthPicker: React.FC<LessonLengthPickerProps> = ({ value, onChange, controls }) => (
  <div role="tablist" aria-label="Lesson length" className="relative inline-flex rounded-full border border-border bg-card p-1 shadow-soft">
    {lessonLengths.map((opt, idx) => {
      const active = value === opt.value;
      return (
        <button
          key={opt.value}
          id={`duration-tab-${opt.value}`}
          type="button"
          role="tab"
          tabIndex={active ? 0 : -1}
          aria-selected={active}
          aria-controls={controls}
          onClick={() => onChange(opt.value)}
          onKeyDown={(e) => {
            const count = lessonLengths.length;
            let next: LessonLength | null = null;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") next = lessonLengths[(idx + 1) % count].value;
            else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = lessonLengths[(idx - 1 + count) % count].value;
            else if (e.key === "Home") next = lessonLengths[0].value;
            else if (e.key === "End") next = lessonLengths[count - 1].value;
            if (next) {
              e.preventDefault();
              onChange(next);
              document.getElementById(`duration-tab-${next}`)?.focus();
            }
          }}
          className={cn(
            "relative z-10 h-11 rounded-full px-6 text-sm font-medium transition-colors duration-300",
            active ? "text-white" : "text-brand-dark/70 hover:text-brand-dark",
          )}
        >
          {active && (
            <motion.span
              layoutId="duration-pill"
              className="absolute inset-0 -z-10 rounded-full bg-brand-primary"
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
            />
          )}
          {opt.label}
        </button>
      );
    })}
  </div>
);

export default LessonLengthPicker;
