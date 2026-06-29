"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bot,
  MessageSquare,
  Database,
  Sparkles,
  Cog,
  Smartphone,
  Building2,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { SkillCard } from "@/components/ui/SkillCard";
import { aiSkills } from "@/data/content";

export function AIExpertise() {
  return (
    <section
      id="expertise-ia"
      className="section-padding relative overflow-hidden"
      aria-labelledby="ai-heading"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative">
        <SectionHeader
          eyebrow="IA & Automatisation"
          title="Intelligence artificielle au service du produit"
          description="Agents autonomes, RAG, chatbots intelligents et automatisation des processus — l'IA intégrée nativement dans vos applications web et mobiles."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl"
        >
          <div className="glass-card overflow-hidden p-6 md:p-8">
            <div className="mb-6 text-center">
              <h3 id="ai-heading" className="font-display text-2xl font-bold text-white">
                Automatisation n8n
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                Workflows automatisés — orchestration de tâches, intégrations
                entre services et processus métier
              </p>
            </div>
            <div className="relative mx-auto aspect-[478/324] max-w-xl overflow-hidden rounded-xl border border-white/10 bg-black">
              <Image
                src="/images/n8n-automation.jpg"
                alt="Workflow d'automatisation n8n"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 480px"
                priority={false}
              />
            </div>
          </div>
        </motion.div>

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {aiSkills.map((skill, i) => (
            <TechBadge
              key={skill}
              label={skill}
              variant={["violet", "pink", "cyan", "blue"][i % 4] as "violet" | "pink" | "cyan" | "blue"}
            />
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <SkillCard
            icon={Bot}
            title="Agents IA autonomes"
            description="Agents capables d'exécuter des tâches complexes, d'interagir avec des outils et de prendre des décisions."
            accent="violet"
          />
          <SkillCard
            icon={Database}
            title="RAG & LLM"
            description="Retrieval-Augmented Generation pour des réponses contextuelles basées sur vos données métier."
            accent="cyan"
          />
          <SkillCard
            icon={MessageSquare}
            title="Chatbots intelligents"
            description="Assistants conversationnels multicanaux avec mémoire, personnalité et intégration CRM."
            accent="pink"
          />
          <SkillCard
            icon={Cog}
            title="Automatisation n8n"
            description="Workflows automatisés avec n8n — orchestration de tâches, traitement documentaire, emails, rapports et intégrations entre services."
            accent="blue"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          <div className="glass-card-hover flex items-center gap-4 p-6">
            <Sparkles className="h-8 w-8 shrink-0 text-neutral-200" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Prompt Engineering</p>
              <p className="text-sm text-neutral-400">Optimisation des prompts pour des résultats précis</p>
            </div>
          </div>
          <div className="glass-card-hover flex items-center gap-4 p-6">
            <Smartphone className="h-8 w-8 shrink-0 text-neutral-200" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">IA Web & Mobile</p>
              <p className="text-sm text-neutral-400">Intégration native dans vos applications</p>
            </div>
          </div>
          <div className="glass-card-hover flex items-center gap-4 p-6">
            <Building2 className="h-8 w-8 shrink-0 text-neutral-200" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Solutions entreprise</p>
              <p className="text-sm text-neutral-400">IA adaptée aux besoins métier spécifiques</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
