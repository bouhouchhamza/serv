import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/booking", label: "Reparatie" },
  { href: "/shop", label: "Onderdelen" },
  { href: "/about", label: "Over Ons" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)]/80 bg-[rgba(15,15,15,0.8)] backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-display text-xl tracking-wide">
          Rotterdam Service
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/booking" className={cn(buttonVariants("primary", "sm"), "hidden md:inline-flex")}>
          Boek Nu
        </Link>
      </Container>
    </header>
  );
}
