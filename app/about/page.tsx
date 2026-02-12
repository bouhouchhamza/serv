import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "@/lib/data/team";

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="py-16 md:py-24">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow="Over Ons"
            title="Techniek, service en vertrouwen"
            subtitle="Wij combineren lokale nabijheid met jarenlange ervaring in herstellingen van huishoudtoestellen."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h3 className="mb-3 text-xl font-semibold">Ons Verhaal</h3>
                <p className="text-sm text-[var(--muted)]">
                  Rotterdam Service startte als klein technisch atelier en groeide uit tot een
                  complete partner voor diagnose, reparatie en onderdelenlevering.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h3 className="mb-3 text-xl font-semibold">Onze Missie</h3>
                <p className="text-sm text-[var(--muted)]">
                  Duurzaam herstellen in plaats van vervangen, met transparante prijzen en snelle
                  service voor elk huishouden.
                </p>
              </article>
            </Reveal>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-3xl">Team</h3>
            <div className="grid gap-5 md:grid-cols-3">
              {team.map((member, index) => (
                <Reveal key={member.role} delay={index * 0.08}>
                  <article className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                    <div className="relative aspect-[4/3] border-b border-[var(--border)]">
                      <Image src={member.image} alt={member.role} fill className="object-cover" />
                    </div>
                    <div className="space-y-2 p-4">
                      <p className="text-sm text-[var(--accent)]">{member.role}</p>
                      <h4 className="text-lg font-semibold">{member.name}</h4>
                      <p className="text-sm text-[var(--muted)]">{member.bio}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
