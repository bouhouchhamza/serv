import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageTransition } from "@/components/motion/PageTransition";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonVariants } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="py-16 md:py-24">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Contact"
            title="We helpen je snel verder"
            subtitle="Stel je vraag via het formulier of gebruik onze contactgegevens voor directe ondersteuning."
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <ContactForm />

            <div className="space-y-6">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
                <p className="mb-4 text-base font-semibold text-[var(--text)]">Bedrijfsinformatie</p>
                <p className="mb-2 flex items-center gap-2">
                  <MapPin size={16} className="text-[var(--accent)]" /> Marconistraat 180,
                  Rotterdam
                </p>
                <p className="mb-2 flex items-center gap-2">
                  <Phone size={16} className="text-[var(--accent)]" /> +31 10 123 45 67
                </p>
                <p>service@rotterdam-repair.nl</p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex aspect-[4/3] items-center justify-center bg-[linear-gradient(135deg,#1f1f1f,#121212)]">
                  <div className="text-center">
                    <p className="text-sm text-[var(--muted)]">Google Maps Placeholder</p>
                    <p className="mt-1 text-lg font-semibold">Rotterdam, Nederland</p>
                  </div>
                </div>
                <div className="p-4">
                  <Link href="#" className={buttonVariants("outline", "sm")}>
                    Bekijk route (placeholder)
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
