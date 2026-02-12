"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), {
  ssr: false,
  loading: () => <div className="pointer-events-none absolute inset-0 -z-10" />,
});

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <SceneCanvas />
      <Container>
        <div className="max-w-3xl space-y-8">
          <Badge>Snelle service in Rotterdam</Badge>
          <motion.h1
            className="font-display text-5xl leading-[0.95] md:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            Premium herstelling van huishoudtoestellen, zonder gedoe.
          </motion.h1>
          <motion.p
            className="max-w-2xl text-base text-[var(--muted)] md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
          >
            Van wasmachines tot koelkasten en ovens: onze techniekers lossen storingen
            snel op, bij jou thuis of in onze werkplaats.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <Link href="/booking" className={buttonVariants("primary", "lg")}>
              Reparatie Inplannen
            </Link>
            <Link
              href="/shop"
              className={cn(buttonVariants("outline", "lg"), "backdrop-blur-sm")}
            >
              Onderdelen Zoeken
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
