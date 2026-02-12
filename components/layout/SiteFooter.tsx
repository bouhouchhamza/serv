import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/30 py-10">
      <Container className="grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <p className="font-display text-xl">Rotterdam Service</p>
          <p className="text-sm text-[var(--muted)]">
            Premium herstellingen en onderdelen voor huishoudtoestellen in en rond Rotterdam.
          </p>
        </div>
        <div className="space-y-2 text-sm text-[var(--muted)]">
          <p className="font-medium text-[var(--text)]">Contact</p>
          <p>Marconistraat 180, Rotterdam</p>
          <p>+31 10 123 45 67</p>
          <p>service@rotterdam-repair.nl</p>
        </div>
        <div className="space-y-2 text-sm text-[var(--muted)]">
          <p className="font-medium text-[var(--text)]">Snelle links</p>
          <Link href="/booking" className="block hover:text-[var(--accent)]">
            Reparatie inplannen
          </Link>
          <Link href="/shop" className="block hover:text-[var(--accent)]">
            Onderdelen webshop
          </Link>
          <Link href="/contact" className="block hover:text-[var(--accent)]">
            Contact opnemen
          </Link>
        </div>
      </Container>
    </footer>
  );
}
