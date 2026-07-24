import Image from "next/image";
import Link from "next/link";
import { Clock, Leaf, Flower2 } from "lucide-react";

export default function SignatureRitual() {
  return (
    <section className="bg-cream py-6 px-6 md:px-16">
      <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden flex flex-col md:flex-row">

        {/* Left — image */}
        <div className="relative w-full md:w-[42%] min-h-[280px] flex-shrink-0">
          <Image
            src="/images/signature-ritual.jpg"
            alt="Woman relaxing during signature spa ritual treatment"
            fill
            className="object-cover object-center"
          />
        </div>

        {/* Right — olive content panel */}
        <div className="relative bg-olive flex-1 px-10 py-10 flex flex-col justify-center gap-5 overflow-hidden">

          {/* Decorative botanical outline — top right corner */}
          <div
            className="absolute top-0 right-0 w-48 h-48 opacity-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <Image
              src="/images/botanical-outline.png"
              alt=""
              fill
              className="object-contain object-top"
            />
          </div>

          {/* Eyebrow */}
          <p className="font-sans text-gold text-xs font-semibold tracking-[0.25em] uppercase">
            Our Signature Experience
          </p>

          {/* Heading + gold dash */}
          <div className="flex items-center gap-4">
            <h2 className="font-serif text-white text-3xl md:text-4xl font-semibold">
              Signature Ritual
            </h2>
            <div className="w-10 h-[2px] bg-gold flex-shrink-0" />
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/15" />

          {/* Description */}
          <p className="font-sans text-white/80 text-sm md:text-base leading-loose max-w-lg">
            A two-hour holistic journey combining Thai Shiatsu, Balinese, Lomi Lomi
            and Indian Head, Face & Head therapies for total relaxation and renewal.
          </p>

          {/* Feature pills + CTA row */}
          <div className="flex flex-wrap items-center gap-6 mt-2">
            {/* Pills */}
            <div className="flex flex-wrap gap-5">
              <div className="flex items-center gap-2 text-white/80 text-xs font-sans uppercase tracking-wide">
                <Clock size={15} strokeWidth={1.5} className="text-gold" />
                2 Hours
              </div>
              <div className="flex items-center gap-2 text-white/80 text-xs font-sans uppercase tracking-wide">
                <Leaf size={15} strokeWidth={1.5} className="text-gold" />
                Holistic Blend
              </div>
              <div className="flex items-center gap-2 text-white/80 text-xs font-sans uppercase tracking-wide">
                <Flower2 size={15} strokeWidth={1.5} className="text-gold" />
                Deep Relaxation
              </div>
            </div>

            {/* CTA */}
            <Link
              href="https://wa.me/message/OZO2XVDLBPYUJ1"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto font-sans text-sm font-semibold text-white border border-white/60 hover:border-white hover:bg-white/10 px-5 py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap"
            >
              Book Signature Experience
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}