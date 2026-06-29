import { Hero } from "@/components/sections/Hero";
import { WebExpertise } from "@/components/sections/WebExpertise";
import { MobileExpertise } from "@/components/sections/MobileExpertise";
import { DevOpsExpertise } from "@/components/sections/DevOpsExpertise";
import { AIExpertise } from "@/components/sections/AIExpertise";
import { Lifecycle } from "@/components/sections/Lifecycle";
import { ValueProposition } from "@/components/sections/ValueProposition";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WebExpertise />
      <MobileExpertise />
      <DevOpsExpertise />
      <AIExpertise />
      <Lifecycle />
      <ValueProposition />
    </>
  );
}
