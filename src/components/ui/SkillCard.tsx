import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SkillCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  tags?: string[];
  accent?: "cyan" | "violet" | "blue" | "pink";
  className?: string;
}

const iconStyle = "text-neutral-100 bg-white/[0.06] border-white/15";

const accentStyles = {
  cyan: { icon: iconStyle },
  violet: { icon: iconStyle },
  blue: { icon: iconStyle },
  pink: { icon: iconStyle },
};

export function SkillCard({
  icon: Icon,
  title,
  description,
  tags,
  accent = "cyan",
  className,
}: SkillCardProps) {
  const styles = accentStyles[accent];

  return (
    <article
      className={cn("group glass-card-hover p-6 md:p-8", className)}
    >
      <div
        className={cn(
          "mb-5 inline-flex rounded-xl border p-3",
          styles.icon
        )}
        aria-hidden="true"
      >
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </div>
      <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-400">{description}</p>
      {tags && tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies : ${title}`}>
          {tags.map((tag) => (
            <li key={tag}>
              <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-neutral-400">
                {tag}
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
