import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { getPlaceHref, places } from "@/data/places";
import { navLinks } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        {/* Brand & tagline */}
        <div className="md:col-span-5">
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt=""
              width={40}
              height={40}
              aria-hidden="true"
              className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <span className="font-display text-xl font-bold tracking-tight text-text">
              Discover <span className="text-primary">Jordan</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            From the rose-red walls of Petra to the starlit dunes of Wadi Rum —
            a multimedia journey through eight of Jordan&apos;s most iconic
            destinations.
          </p>
        </div>

        {/* Destinations */}
        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text">
            Destinations
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {places.map((place) => (
              <li key={place.slug}>
                <Link
                  href={getPlaceHref(place.slug)}
                  className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-primary"
                >
                  <MapPin
                    className="h-3.5 w-3.5 text-secondary transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />
                  {place.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted transition-colors duration-200 hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {year} Discover Jordan. All rights reserved.</p>
          <p>A University Multimedia Project</p>
        </div>
      </div>
    </footer>
  );
}
