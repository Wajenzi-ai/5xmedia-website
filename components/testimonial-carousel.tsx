"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useState } from "react";
import type { Testimonial } from "@/lib/content";

type TestimonialCarouselProps = {
  testimonials: Testimonial[];
};

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  function move(direction: 1 | -1) {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/10 p-6 text-white backdrop-blur">
      <Quote aria-hidden="true" className="h-8 w-8 text-pulse" />
      <div className="mt-8 min-h-64 overflow-hidden sm:min-h-52">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
          >
            <blockquote className="text-2xl font-semibold leading-snug sm:text-3xl">
              “{active.quote}”
            </blockquote>
            <div className="mt-8">
              <p className="font-semibold">{active.name}</p>
              <p className="mt-1 text-sm text-white/60">
                {active.role}, {active.company}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-2">
          {testimonials.map((testimonial, dotIndex) => (
            <button
              key={testimonial.name}
              type="button"
              aria-label={`Show testimonial ${dotIndex + 1}`}
              onClick={() => setIndex(dotIndex)}
              className={`h-2.5 rounded-full transition ${
                dotIndex === index ? "w-8 bg-pulse" : "w-2.5 bg-white/25"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:bg-white/10"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:bg-white/10"
          >
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
