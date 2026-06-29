"use client";

import { motion } from "framer-motion";
import {
  Layout,
  Palette,
  Zap,
  Globe,
  Database,
  Shield,
  Network,
  Plug,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";
import { SkillCard } from "@/components/ui/SkillCard";
import { frontendSkills, backendSkills } from "@/data/content";

export function WebExpertise() {
  return (
    <section
      id="expertise-web"
      className="section-padding relative bg-bg-soft/30"
      aria-labelledby="web-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <Container className="relative">
        <SectionHeader
          eyebrow="Expertise Web"
          title="Développement web moderne & performant"
          description="Interfaces utilisateur soignées couplées à des backends robustes — pour des applications web rapides, accessibles et évolutives."
        />

        <div className="mb-12 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl border border-accent-cyan/20 bg-accent-cyan/10 p-3 text-accent-cyan">
                <Layout className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 id="web-heading" className="font-display text-2xl font-bold text-white">
                  Frontend
                </h3>
                <p className="text-sm text-neutral-400">
                  Interfaces modernes, responsive & accessibles
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2" role="list" aria-label="Compétences frontend">
              {frontendSkills.map((skill, i) => (
                <TechBadge
                  key={skill}
                  label={skill}
                  variant={i % 2 === 0 ? "cyan" : "blue"}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl border border-accent-violet/20 bg-accent-violet/10 p-3 text-accent-violet">
                <Database className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Backend</h3>
                <p className="text-sm text-neutral-400">
                  APIs REST, auth & architecture scalable
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2" role="list" aria-label="Compétences backend">
              {backendSkills.map((skill, i) => (
                <TechBadge
                  key={skill}
                  label={skill}
                  variant={i % 2 === 0 ? "violet" : "pink"}
                />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <SkillCard
            icon={Palette}
            title="UI/UX soignée"
            description="Design systems cohérents, animations fluides et expériences utilisateur intuitives sur tous les écrans."
            accent="cyan"
          />
          <SkillCard
            icon={Zap}
            title="Performance web"
            description="Optimisation Core Web Vitals, lazy loading, SSR/SSG avec Next.js pour des chargements instantanés."
            accent="blue"
          />
          <SkillCard
            icon={Shield}
            title="Authentification"
            description="JWT, OAuth2, sessions sécurisées et gestion fine des rôles et permissions utilisateurs."
            accent="violet"
          />
          <SkillCard
            icon={Plug}
            title="Intégrations API"
            description="Connexion fluide à des services tiers — paiement, email, stockage cloud et webhooks."
            accent="pink"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-card flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left"
        >
          <Globe className="h-10 w-10 shrink-0 text-accent-cyan" aria-hidden="true" />
          <div>
            <p className="font-display text-lg font-semibold text-white">
              Stack web complète
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              React · Next.js · TypeScript · Tailwind CSS · Python · FastAPI — une
              chaîne technologique cohérente du navigateur au serveur.
            </p>
          </div>
          <Network className="hidden h-10 w-10 shrink-0 text-accent-violet sm:block" aria-hidden="true" />
        </motion.div>
      </Container>
    </section>
  );
}
