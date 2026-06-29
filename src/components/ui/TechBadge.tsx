import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  variant?: "default" | "cyan" | "violet" | "blue" | "pink";
  className?: string;
}

const variants = {
  default: "border-white/10 bg-white/5 text-neutral-300",
  cyan: "border-accent-cyan/20 bg-accent-cyan/10 text-accent-cyan",
  violet: "border-accent-violet/20 bg-accent-violet/10 text-accent-violet",
  blue: "border-accent-blue/20 bg-accent-blue/10 text-accent-blue",
  pink: "border-accent-pink/20 bg-accent-pink/10 text-accent-pink",
};

export function TechBadge({
  label,
  variant = "default",
  className,
}: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium transition-colors",
        variants[variant],
        className
      )}
    >
      {label}
    </span>
  );
}
