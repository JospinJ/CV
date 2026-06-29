"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  Globe,
  Smartphone,
  Brain,
  Rocket,
  Cog,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { valuePropositions } from "@/data/content";

const icons = [
  Lightbulb,
  Globe,
  Smartphone,
  Brain,
  Rocket,
  Cog,
  TrendingUp,
];

export function ValueProposition() {
  return (
    <section
      className="section-padding relative bg-bg-soft/50"
      aria-labelledby="value-heading"
    >
      <Container>
        <SectionHeader
          eyebrow="Vision produit"
          title="Un ingénieur complet, de l'idée au produit"
          description="À la fin de votre visite, une chose est claire : je suis capable de transformer une vision en solution numérique opérationnelle, sans dépendre d'une équipe externe."
          align="center"
        />

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {valuePropositions.map((item, index) => {
            const Icon = icons[index] ?? Lightbulb;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="glass-card-hover group p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-accent-cyan transition-colors group-hover:border-accent-cyan/30 group-hover:bg-accent-cyan/10">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-neutral-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 id={index === 0 ? "value-heading" : undefined} className="font-display font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
