export interface NavLink {
  label: string;
  href: string;
}

/** Primary navigation, shared by the Navbar, mobile menu and Footer. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Map", href: "/#map" },
];
