import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";

import Logo from "./Logo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Packages", href: "/packages" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const treatments = [
  "Massage Therapy",
  "Beauty & Skin",
  "Nail Care",
  "Hair Styling",
  "Wellness Rituals",
];

export default function Footer() {
  return (
    <footer className="relative bg-footer text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Logo */}
          <div>
            <Logo />

            <p className="mt-6 text-white/70 text-sm leading-7 max-w-xs">
              Relax. Restore. Renew.
              <br />
              Your journey to wellness begins here.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-5 uppercase tracking-wider text-sm">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="font-semibold mb-5 uppercase tracking-wider text-sm">
              Treatments
            </h3>

            <ul className="space-y-3">
              {treatments.map((item) => (
                <li
                  key={item}
                  className="text-white/70 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-5 uppercase tracking-wider text-sm">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <Phone size={16} className="text-gold mt-1" />
                <span className="text-white/70">
                  +254 768 007 870
                </span>
              </div>

              <div className="flex gap-3">
                <Mail size={16} className="text-gold mt-1" />
                <span className="text-white/70">
                  info@thespabyflorence.com
                </span>
              </div>

              <div className="flex gap-3">
                <MapPin
                  size={16}
                  className="text-gold mt-1 shrink-0"
                />

                <span className="text-white/70 leading-6">
                  Diani Beach Road
                  <br />
                  Ali Plaza
                  <br />
                  Opposite Diani Reef Hotel
                  <br />
                  Diani, Kenya
                </span>
              </div>

              <div className="flex gap-3">
                <Clock3 size={16} className="text-gold mt-1" />

                <span className="text-white/70">
                  Mon – Sun
                  <br />
                  9:00 AM – 6:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-5 uppercase tracking-wider text-sm">
              Follow Us
            </h3>

            <div className="flex gap-5 text-xl">
              <a
                href="#"
                className="hover:text-gold transition-colors"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="hover:text-gold transition-colors"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="hover:text-gold transition-colors"
              >
                <FaTiktok />
              </a>

              <a
                href="https://wa.me/254768007870"
                className="hover:text-gold transition-colors"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-8 text-center text-sm text-white/50">
          © {new Date().getFullYear()} The Spa by Florence. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}