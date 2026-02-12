import { Container } from "@/components/layout/Container";
import { PageTransition } from "@/components/motion/PageTransition";
import { BookingForm } from "@/components/forms/BookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function BookingPage() {
  return (
    <PageTransition>
      <section className="py-16 md:py-24">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Reparatie"
            title="Plan je herstelling in"
            subtitle="Vul het formulier in en we nemen snel contact op voor planning en kostenindicatie."
          />
          <BookingForm />
        </Container>
      </section>
    </PageTransition>
  );
}
