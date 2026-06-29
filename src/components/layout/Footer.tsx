import Link from "next/link";
import { Linkedin, Mail, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { navLinks, siteConfig } from "@/data/content";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-bg-soft/50" role="contentinfo">
      <Container className="py-10 md:py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <div className="mb-3 flex items-center justify-center gap-2.5 font-display text-lg font-bold text-white md:justify-start">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white">
                <Code2 className="h-5 w-5" aria-hidden="true" />
              </span>
              {siteConfig.name}
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
              Ingénieur full stack — de l&apos;idée au produit numérique opérationnel.
            </p>
          </div>

          <nav aria-label="Sections du portfolio">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2" role="list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/[0.08] pt-6 text-center">
          <p className="text-xs text-neutral-600">
            &copy; {currentYear} {siteConfig.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
