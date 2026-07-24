import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HandHeart, Sparkles, Hand, Scissors, Flower2 } from "lucide-react";

const services = [
  {
    title: "Massage Therapy",
    description:
      "Relaxing to deep tissue, we offer a variety of therapeutic massages.",
    image: "/images/services/massage.jpg",
    icon: HandHeart,
    href: "#treatments",
  },
  {
    title: "Beauty & Skin",
    description:
      "Facials, skin treatments and waxing for healthy, radiant skin.",
    image: "/images/services/beauty.jpg",
    icon: Sparkles,
    href: "#treatments",
  },
  {
    title: "Nail Care",
    description:
      "Manicure, pedicure and nail art for the perfect finish.",
    image: "/images/services/nails.jpg",
    icon: Hand,
    href: "#treatments",
  },
  {
    title: "Hair & Styling",
    description:
      "Professional hairdressing and treatments to elevate your look.",
    image: "/images/services/hair.jpg",
    icon: Scissors,
    href: "#treatments",
  },
  {
    title: "Wellness Rituals",
    description:
      "Holistic rituals and wellness experiences for mind and body.",
    image: "/images/services/wellness.jpg",
    icon: Flower2,
    href: "#treatments",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-sans text-gold font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            Our Treatments
          </p>
          <h2 className="font-serif text-charcoal text-3xl md:text-4xl font-semibold">
            Explore Our Services
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-shadow duration-300 flex flex-col"
              >
                {/* Image with icon badge */}
                <div className="relative w-full aspect-[4/3]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover object-center"
                  />
                  {/* Olive circle icon badge */}
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-full bg-olive/90 flex items-center justify-center shadow-md">
                    <Icon size={18} className="text-white" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Text */}
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <h3 className="font-serif text-charcoal text-base font-semibold leading-snug">
                    {service.title}
                  </h3>
                  <p className="font-sans text-warmgray text-base leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <div className="mt-2">
                    <ArrowRight
                      size={16}
                      className="text-charcoal group-hover:text-gold group-hover:translate-x-1 transition-all duration-200"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}