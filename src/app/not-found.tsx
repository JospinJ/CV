import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm text-accent-cyan">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white">
        Page introuvable
      </h1>
      <p className="mt-3 max-w-md text-neutral-400">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-gradient-hero px-6 py-3 text-sm font-semibold text-bg"
      >
        Retour à l&apos;accueil
      </Link>
    </Container>
  );
}
