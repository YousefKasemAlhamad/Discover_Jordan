import Link from "next/link";
import { Compass } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Sticky translucent header (Server Component).
 * Only the ThemeToggle and MobileMenu islands are client-side.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md supports-[backdrop-filter]:bg-surface/70">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg"
          aria-label="Discover Jordan — home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft transition-transform duration-300 group-hover:rotate-12">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-text">
            Discover <span className="text-primary">Jordan</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:bg-primary/10 hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />
          <MobileMenu links={navLinks} />
        </div>
      </nav>
    </header>
  );
}
