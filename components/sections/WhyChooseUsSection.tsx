import { Clock3, Shield, Sparkles, Wallet } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/lib/data/why-us";

const icons = [Clock3, Sparkles, Wallet, Shield];

export function WhyChooseUsSection() {
  return (
    <section className="py-20 md:py-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Waarom Wij"
          title="Betrouwbare service met premium afwerking"
          subtitle="We combineren technische precisie met duidelijke communicatie en snelle uitvoering."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {whyUs.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/15 text-[var(--accent)]">
                    <Icon size={18} />
                  </div>
                  <h3 className="mb-1.5 text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
