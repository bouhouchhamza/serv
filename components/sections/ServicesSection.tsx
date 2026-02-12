import { Home, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data/services";

const iconMap = {
  House: Home,
  Wrench,
  ShieldCheck,
};

export function ServicesSection() {
  return (
    <section className="py-20 md:py-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Diensten"
          title="Reparaties op jouw tempo"
          subtitle="Kies voor service aan huis, in onze werkplaats of onder garantie via partnermerken."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Wrench;
            return (
              <Reveal key={service.title} delay={index * 0.08}>
                <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent)]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
