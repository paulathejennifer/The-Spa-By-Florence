import Link from "next/link";
import Image from "next/image";

type LogoProps = {
  variant?: "dark" | "light";
};

export default function Logo({ variant = "light" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-charcoal";
  const subColor = variant === "light" ? "text-white/80" : "text-warmgray";

  return (
    <Link href="/" className="flex items-center gap-3 group">
      {/* Text on the LEFT */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold uppercase tracking-[0.15em] text-2xl ${textColor}`}
        >
          The Spa
        </span>
        <span
          className={`font-heading-script text-xl ${subColor}`}
          style={{ marginTop: "3px" }}
        >
          by Florence
        </span>
      </div>

      {/* Flower icon on the RIGHT */}
      <div className="relative w-20 h-20 flex-shrink-0">
        <Image
          src="/images/logo-icon.png"
          alt="The Spa by Florence floral icon"
          fill
          className="object-contain"
        />
      </div>
    </Link>
  );
}