"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { stats, siteConfig } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden pt-20"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-center pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            custom={0}
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-300"
          >
            <Sparkles className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
            <span>Ingénieur Full Stack · Architecte Logiciel</span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            custom={1}
            variants={fadeUp}
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="text-white">Je transforme des </span>
            <span className="gradient-text">idées</span>
            <span className="text-white"> en </span>
            <span className="gradient-text">produits numériques</span>
            <span className="text-white"> opérationnels</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400 sm:text-xl"
          >
            {siteConfig.name} conçoit, développe, déploie et maintient des
            solutions complètes — web, mobile, IA et cloud — du premier
            wireframe à la production.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="#expertise-web"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-hero px-7 py-3.5 text-base font-semibold text-bg transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Découvrir mon expertise
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10"
            >
              {siteConfig.email}
            </Link>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
            role="list"
            aria-label="Domaines d'expertise"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                role="listitem"
                className="glass-card px-4 py-5 text-center"
              >
                <p className="font-display text-lg font-bold text-white sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-neutral-500 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <ArrowDown className="h-5 w-5 animate-bounce text-neutral-600" />
        </motion.div>
      </Container>
    </section>
  );
}
