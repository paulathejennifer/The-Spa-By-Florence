"use client";

import Image from "next/image";

const images = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Spa treatment room" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Facial treatment" },
  { src: "/images/gallery/gallery-3.jpg", alt: "Relaxation lounge" },
  { src: "/images/gallery/gallery-4.jpg", alt: "Nail care treatment" },
  { src: "/images/gallery/gallery-5.jpg", alt: "Reception area" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Relaxation Area" },
  { src: "/images/gallery/gallery-7.jpg", alt: "Relaxation Area" },
{ src: "/images/gallery/gallery-9.jpg", alt: "Relaxation Area" },
  { src: "/images/gallery/gallery-8.jpg", alt: "Relaxation Area" },
  { src: "/images/gallery/gallery-9.jpg", alt: "Relaxation Area" },
  { src: "/images/gallery/gallery-6.jpg", alt: "Relaxation Area" },
];

// Duplicated so the loop looks seamless
const allImages = [...images, ...images];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-cream py-10 overflow-hidden">
      <p className="font-sans text-gold text-xs font-semibold tracking-[0.25em] uppercase text-center mb-8">
        A Glimpse of Our Sanctuary
      </p>

      {/* Scrolling strip */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex gap-4 w-max animate-scroll"
          // animate-scroll is a custom keyframe defined below in globals.css
        >
          {allImages.map((image, index) => (
            <div
              key={index}
              className="relative h-64 w-72 flex-shrink-0 rounded-xl overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}