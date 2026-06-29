"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  TabletSmartphone,
  Cloud,
  Bot,
  Wifi,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { SkillCard } from "@/components/ui/SkillCard";
import { mobileHighlights, mobileTechnologies } from "@/data/content";

export function MobileExpertise() {
  return (
    <section
      id="expertise-mobile"
      className="section-padding relative"
      aria-labelledby="mobile-heading"
    >
      <Container>
        <SectionHeader
          eyebrow="Expertise Mobile"
          title="Applications mobiles modernes & connectées"
          description="Développement cross-platform avec React Native et Flutter — des expériences natives sur iOS et Android, synchronisées avec le cloud et enrichies par l'IA."
        />

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {mobileTechnologies.map((tech) => (
            <TechBadge key={tech} label={tech} variant="cyan" className="px-5 py-2 text-base" />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="glass-card relative overflow-hidden p-8">
              <Smartphone
                className="mx-auto h-32 w-32 text-accent-cyan/80"
                strokeWidth={1}
                aria-hidden="true"
              />
              <h3 id="mobile-heading" className="mt-6 text-center font-display text-xl font-bold text-white">
                Mobile-first
              </h3>
              <p className="mt-2 text-center text-sm text-neutral-400">
                Une base de code, deux plateformes — livraison rapide sans compromis
                sur la qualité native.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {mobileHighlights.map((highlight, index) => {
              const icons = [
                TabletSmartphone,
                Smartphone,
                TabletSmartphone,
                Cloud,
                Bot,
                Sparkles,
              ];
              const Icon = icons[index] ?? Smartphone;
              return (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="glass-card-hover flex items-start gap-4 p-5"
                >
                  <div className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-accent-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{highlight}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <SkillCard
            icon={Cloud}
            title="Synchronisation Cloud"
            description="Données en temps réel, mode offline et sync bidirectionnelle entre mobile et backend."
            accent="blue"
          />
          <SkillCard
            icon={Bot}
            title="IA embarquée"
            description="Assistants intelligents, reconnaissance et recommandations directement dans l'app mobile."
            accent="violet"
          />
          <SkillCard
            icon={Wifi}
            title="Apps connectées"
            description="Intégration API REST, notifications push et expériences temps réel fluides."
            accent="cyan"
          />
        </div>
      </Container>
    </section>
  );
}
