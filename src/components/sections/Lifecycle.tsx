"use client";

import { motion } from "framer-motion";
import {
  Search,
  Layers,
  Monitor,
  Server,
  Smartphone,
  Brain,
  Rocket,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { lifecycleSteps } from "@/data/content";

const iconMap: Record<string, LucideIcon> = {
  Search,
  Layers,
  Monitor,
  Server,
  Smartphone,
  Brain,
  Rocket,
  RefreshCw,
};

export function Lifecycle() {
  return (
    <section
      id="cycle-produit"
      className="section-padding relative"
      aria-labelledby="lifecycle-heading"
    >
      <Container>
        <SectionHeader
          eyebrow="Cycle de vie produit"
          title="Maîtrise complète du cycle de développement"
          description="De l'analyse initiale à la maintenance en production, chaque étape est couverte avec rigueur technique et vision produit."
        />

        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {lifecycleSteps.map((step, index) => {
            const Icon = iconMap[step.icon] ?? Layers;
            return (
              <motion.li
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="glass-card-hover group relative p-6"
              >
                <span className="font-mono text-xs text-accent-cyan">{step.step}</span>
                <div
                  className="mb-4 mt-3 inline-flex rounded-lg border border-white/10 bg-white/5 p-2.5 text-accent-violet transition-colors group-hover:border-accent-violet/30 group-hover:bg-accent-violet/10"
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {step.description}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
