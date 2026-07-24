import Image from "next/image";
import { Phone } from "lucide-react";
import WhatsAppIcon from "@/app/components/ui/WhatsAppIcon";

export default function CtaBanner() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20"
    >
      {/* Background Tint */}
      <div className="absolute inset-0 bg-footer/80 backdrop-blur-[1px]" />

      {/* Left Water Ripples */}
      <div className="absolute inset-y-0 left-0 w-80 opacity-30 pointer-events-none">
        <Image
          src="/images/cta-ripples.png"
          alt=""
          fill
          className="object-cover object-left"
        />
      </div>

      {/* Right Flower */}
      <div className="absolute top-0 right-0 h-full w-72 opacity-35 pointer-events-none">
        <Image
          src="/images/cta-flower.png"
          alt=""
          fill
          className="object-contain object-right-top"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-white text-3xl md:text-5xl mb-3">
              Take Time For Yourself
            </h2>

            <p className="font-sans text-white/80 text-base md:text-lg">
              You deserve to relax, rejuvenate and glow.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/254768007870"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-gold px-8 py-4 font-sans text-sm uppercase tracking-wide text-white transition-all duration-300 hover:bg-gold hover:text-footer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book Your Spa Experience
            </a>

            <a
              href="tel:+254768007870"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-8 py-4 font-sans text-sm uppercase tracking-wide text-white transition-all duration-300 hover:bg-white hover:text-footer"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}