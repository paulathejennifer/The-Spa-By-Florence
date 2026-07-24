import { User, ShoppingBag, TreePine, Heart } from "lucide-react";

const features = [
  {
    icon: User,
    title: "Expert Therapists",
    description: "Highly trained professionals passionate about wellness.",
  },
  {
    icon: ShoppingBag,
    title: "Organic Products",
    description: "We use only the finest grade products.",
  },
  {
    icon: TreePine,
    title: "Serene Environment",
    description: "A peaceful space designed for your relaxation.",
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description: "Treatments tailored to your unique needs.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-cream py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-0">

          {/* Left — heading block */}
          <div className="lg:w-[28%] flex-shrink-0 pr-10">
            <p className="font-sans text-gold text-xs font-semibold tracking-[0.25em] uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="font-serif text-charcoal text-3xl md:text-4xl font-semibold leading-snug">
              Your Well-Being
              <br />
              Is Our Priority
            </h2>
            {/* Gold underline dash */}
            <div className="w-8 h-[2px] bg-gold mt-4" />
          </div>

          {/* Right — feature columns */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-border">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col gap-3 px-8 py-4 lg:py-0 first:pl-0 last:pr-0"
                >
                  <Icon
                    size={28}
                    strokeWidth={1.2}
                    className="text-gold"
                  />
                  <h3 className="font-serif text-charcoal text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-warmgray text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}