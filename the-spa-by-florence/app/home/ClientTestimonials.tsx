"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    quote:
      "The Spa by Florence is my happy place! The therapists are amazing and every visit leaves me feeling refreshed, beautiful and balanced.",
    name: "Jane M.",
  },
  {
    quote:
      "Absolutely incredible experience from start to finish. The atmosphere is so calming and the treatments are out of this world.",
    name: "Amina K.",
  },
  {
    quote:
      "I came in stressed and left feeling like a brand new person. The signature ritual is a must-try — pure luxury.",
    name: "Sarah W.",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? reviews.length - 1 : i - 1));
  const next = () => setActive((i) => (i === reviews.length - 1 ? 0 : i + 1));

  const review = reviews[active];

  return (
    <section id="testimonials" className="relative bg-cream py-20 overflow-hidden">

      {/* Left flower */}
      <div className="absolute left-0 bottom-0 w-48 h-48 md:w-64 md:h-64 pointer-events-none select-none opacity-60">
        <Image
          src="/images/flower-left.png"
          alt=""
          fill
          className="object-contain object-bottom-left"
        />
      </div>

      {/* Right flower */}
      <div className="absolute right-0 bottom-0 w-48 h-48 md:w-64 md:h-64 pointer-events-none select-none opacity-60">
        <Image
          src="/images/flower-right.png"
          alt=""
          fill
          className="object-contain object-bottom-right"
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center flex flex-col items-center gap-6">

        {/* Eyebrow */}
        <p className="font-sans text-gold text-xs font-semibold tracking-[0.25em] uppercase">
          What Our Clients Say
        </p>

        {/* Quote marks + text */}
        <div className="relative">
          {/* Opening quote */}
          <span className="absolute -top-4 -left-6 text-gold text-6xl font-serif leading-none select-none">
            "
          </span>

          <p className="font-sans text-charcoal text-base md:text-lg leading-loose px-6">
            {review.quote}
          </p>

          {/* Closing quote */}
          <span className="absolute -bottom-6 -right-4 text-gold text-6xl font-serif leading-none select-none">
            "
          </span>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              className="text-gold fill-gold"
            />
          ))}
        </div>

        {/* Name */}
        <p className="font-sans text-warmgray text-sm tracking-wide">
          — {review.name}
        </p>

        {/* Prev / Next + dots */}
        <div className="flex items-center gap-6 mt-2">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="text-warmgray hover:text-charcoal transition-colors"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                  i === active ? "bg-gold" : "bg-border"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next review"
            className="text-warmgray hover:text-charcoal transition-colors"
          >
            <ChevronRight size={22} />
          </button>
        </div>

      </div>
    </section>
  );
}