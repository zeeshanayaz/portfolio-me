import { Eyebrow } from "@/components/shared/Eyebrow";
import { cn } from "@/lib/utils";

/** Page header: eyebrow, the page's single h1 and a lead paragraph. */
export function PageIntro({
  eyebrow,
  title,
  description,
  className,
  titleClassName = "text-title",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("flex max-w-155 flex-col gap-4", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className={cn("font-bold motion-safe:animate-enter", titleClassName)}>{title}</h1>
      {description && <p className="text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </div>
  );
}
