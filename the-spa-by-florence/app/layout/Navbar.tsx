"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import WhatsAppIcon from "@/app/components/ui/WhatsAppIcon";
import { useActiveSection } from "@/app/hooks/useActiveSection";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const activeId = useActiveSection(navLinks.map((link) => link.href.slice(1)));
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // When on hero (not scrolled): transparent bg, white text
  // When scrolled: white bg, charcoal text
  const linkColor = isScrolled
    ? "text-charcoal hover:text-gold"
    : "text-white hover:text-gold";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
        // no gradient at all on hero — fully transparent so the
        // hero image shows through cleanly behind the navbar
      }`}
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        {/* Logo switches variant based on scroll */}
        <Logo variant={isScrolled ? "dark" : "light"} />

        <ul className={`hidden lg:flex items-center gap-x-8 font-sans text-sm uppercase tracking-wide`}>
          {navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`pb-1 transition-colors duration-300 border-b-2 ${
                    isActive
                      ? "text-gold border-gold"
                      : `${linkColor} border-transparent`
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        
          < a href="https://wa.me/message/OZO2XVDLBPYUJ1"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex items-center gap-x-2 bg-olive hover:bg-olive-hover text-white text-sm font-sans font-semibold uppercase tracking-wide px-5 py-2.5 rounded-full transition-colors"
        >
          <WhatsAppIcon />
          Book Now
        </a>

        <MobileMenu links={navLinks} />
      </nav>
    </header>
  );
}