"use client";

import { motion } from "framer-motion";
import {
  GitBranch,
  Github,
  Workflow,
  Container as ContainerIcon,
  Rocket,
  Terminal,
  Activity,
  FileCode,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { SkillCard } from "@/components/ui/SkillCard";
import { devopsSkills } from "@/data/content";

const pipelineSteps = [
  { label: "Code", icon: FileCode },
  { label: "Git Push", icon: GitBranch },
  { label: "CI/CD", icon: Workflow },
  { label: "Docker", icon: ContainerIcon },
  { label: "Deploy", icon: Rocket },
];

export function DevOpsExpertise() {
  return (
    <section
      id="expertise-devops"
      className="section-padding relative bg-bg-soft/30"
      aria-labelledby="devops-heading"
    >
      <Container>
        <SectionHeader
          eyebrow="Expertise DevOps"
          title="De l'application à la production"
          description="Je ne me contente pas de développer — je mets en production, automatise les déploiements et assure la maintenance continue de vos solutions."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 glass-card p-8"
          aria-label="Pipeline de déploiement"
        >
          <h3 id="devops-heading" className="sr-only">
            Pipeline DevOps
          </h3>
          <ol className="flex flex-wrap items-center justify-center gap-4 md:gap-2">
            {pipelineSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.label} className="flex items-center gap-2 md:gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-accent-cyan/20 bg-accent-cyan/10 text-accent-cyan">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-neutral-400">{step.label}</span>
                  </div>
                  {index < pipelineSteps.length - 1 && (
                    <div
                      className="hidden h-px w-8 bg-gradient-to-r from-accent-cyan/50 to-accent-violet/50 md:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </motion.div>

        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {devopsSkills.map((skill, i) => (
            <TechBadge
              key={skill}
              label={skill}
              variant={["cyan", "violet", "blue", "pink"][i % 4] as "cyan" | "violet" | "blue" | "pink"}
            />
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <SkillCard
            icon={Github}
            title="Git & GitHub"
            description="Workflow Git flow, pull requests, code review et gestion de branches pour une collaboration efficace."
            accent="cyan"
          />
          <SkillCard
            icon={Workflow}
            title="CI/CD"
            description="Pipelines automatisés — tests, build, déploiement continu sur chaque merge pour des livraisons fiables."
            accent="violet"
          />
          <SkillCard
            icon={ContainerIcon}
            title="Docker"
            description="Conteneurisation des applications pour des environnements reproductibles et un déploiement simplifié."
            accent="blue"
          />
          <SkillCard
            icon={Rocket}
            title="Déploiement automatisé"
            description="Mise en production cloud avec rollback automatique, health checks et zero-downtime deployment."
            accent="pink"
          />
          <SkillCard
            icon={Terminal}
            title="Linux & Serveurs"
            description="Administration serveurs, scripts shell, configuration nginx et gestion des environnements de production."
            accent="cyan"
          />
          <SkillCard
            icon={Activity}
            title="Monitoring"
            description="Surveillance des performances, alertes proactives et logs centralisés pour une disponibilité maximale."
            accent="violet"
          />
        </div>
      </Container>
    </section>
  );
}
