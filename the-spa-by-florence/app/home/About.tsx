import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-20 flex flex-col md:flex-row items-center gap-12 md:gap-16">

        {/* Left — photo */}
        <div className="w-full md:w-[40%] flex-shrink-0">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/images/about-bg.jpg"
              alt="Spa room with candles and rolled towel on wooden tray"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Centre — content */}
        <div className="w-full md:w-[45%] flex flex-col gap-5">
          {/* Eyebrow */}
          <p className="font-sans text-gold font-semibold text-xs tracking-[0.25em] uppercase">
            About Us
          </p>

          {/* Heading */}
          <h2 className="font-serif text-charcoal text-3xl md:text-4xl font-semibold leading-snug">
            Where Beauty Meets Wellness
          </h2>

          {/* Body */}
          <p className="font-sans text-warmgray text-sm md:text-base leading-loose">
            At The Spa by Florence, we believe true beauty comes from
            balance. Our serene sanctuary offers a wide range of premium
            treatments designed to relax, rejuvenate and restore you.
            From expert therapists to luxurious products, every detail is
            crafted for your ultimate well-being.
          </p>

          {/* Signature + label */}
          <div className="flex flex-col gap-1 mt-2">
            <span className="font-heading-script text-charcoal text-3xl">
              Florence
            </span>
            <span className="font-sans text-warmgray text-xs tracking-[0.2em] uppercase">
              Founder
            </span>
          </div>
        </div>

        {/* Right — decorative botanical outline */}
        <div
          className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-48 h-64 opacity-20 pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src="/images/botanical-outline.png"
            alt=""
            fill
            className="object-contain object-right"
          />
        </div>

      </div>
    </section>
  );
}