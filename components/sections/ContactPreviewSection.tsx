import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils/cn";

export function ContactPreviewSection() {
  return (
    <section className="pb-20 pt-14 md:pb-28">
      <Container>
        <Reveal>
          <div className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface)] to-black p-8 md:p-10">
            <SectionHeading
              eyebrow="Direct Contact"
              title="Plan vandaag nog je reparatie"
              subtitle="Bel ons of verstuur je aanvraag online. We reageren doorgaans binnen enkele uren."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={buttonVariants("primary", "lg")}>
                Contact Opnemen
              </Link>
              <Link href="/booking" className={cn(buttonVariants("outline", "lg"))}>
                Naar Reparatieformulier
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
