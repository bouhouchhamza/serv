import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brands } from "@/lib/data/brands";

export function BrandsSection() {
  return (
    <section className="py-20 md:py-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Garantie Partners"
          title="Erkende service voor toonaangevende merken"
          subtitle="Wij behandelen garantiegevallen correct en efficient, inclusief onderdelen en opvolging."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {brands.map((brand, index) => (
            <Reveal key={brand.name} delay={index * 0.05}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center text-sm font-semibold tracking-wide text-[var(--muted)] transition-colors hover:text-[var(--accent)]">
                {brand.name}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
