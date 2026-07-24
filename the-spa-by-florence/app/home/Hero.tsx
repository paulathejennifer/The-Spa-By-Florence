import Image from "next/image";
import Button from "@/app/components/ui/Button";
import WhatsAppIcon from "@/app/components/ui/WhatsAppIcon";
import { Image as ImageIcon } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <Image
        src="/images/hero-bg.jpg"
        alt="Luxury spa treatment room with candles and massage table"
        fill
        priority
        className="object-cover object-center"
      />

      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            100deg,
            rgba(46, 42, 39, 0.82) 0%,
            rgba(46, 42, 39, 0.65) 30%,
            rgba(46, 42, 39, 0.25) 60%,
            rgba(46, 42, 39, 0) 85%
          )`,
        }}
        // darker overlay than the cream version — text is white here
        // so we need enough contrast against the background image
      />

      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 pt-24">
        <div className="max-w-xl">

          {/* Eyebrow */}
          <p className="font-sans text-gold font-semibold text-xs md:text-sm tracking-[0.25em] uppercase mb-4">
            Welcome to The Spa by Florence
          </p>

          {/* Heading: "Find Your" in serif, "Balance" in script */}
          <div className="mb-2">
            <h1 className="font-serif text-white text-5xl md:text-6xl lg:text-7xl leading-[1.05] font-semibold">
              Find Your
            </h1>

            {/* Gold dash separator — the detail from the design */}
            <div className="w-10 h-[2px] bg-gold my-3" />

            <p className="font-heading-script text-gold text-5xl md:text-6xl lg:text-7xl normal-case leading-none">
              Balance
            </p>
          </div>

          {/* Subheading */}
          <h2 className="font-serif text-white text-xl md:text-2xl font-medium mt-4 mb-3">
            Relax. Restore. Renew.
          </h2>

          {/* Body */}
          <p className="font-sans text-white/75 text-sm md:text-base mb-8 max-w-md leading-loose">
            Luxury spa experiences designed to refresh your body, calm
            your mind, and restore your natural glow.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Button
              href="https://wa.me/message/OZO2XVDLBPYUJ1"
              variant="primary"
              icon={<WhatsAppIcon className="w-4 h-4" />}
            >
              Book Appointment
            </Button>
            <Button
              href="#services"
              variant="secondary-white"
              icon={<ImageIcon size={16} />}
            >
              Explore Treatments
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}