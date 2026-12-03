import { Eyebrow } from "@/components/shared/Eyebrow";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  /** Text or a link shown at the right on wide screens. */
  aside?: React.ReactNode;
  size?: "lg" | "md";
  as?: "h1" | "h2";
  className?: string;
}

/** Eyebrow + heading with an optional right-aligned aside, as used by every section. */
export function SectionHeader({ id, eyebrow, title, aside, size = "lg", as: Heading = "h2", className }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="flex flex-col gap-3.5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading id={id} className={cn("font-bold", size === "lg" ? "text-h2" : "text-h2-sm")}>
          {title}
        </Heading>
      </div>
      {aside}
    </div>
  );
}
