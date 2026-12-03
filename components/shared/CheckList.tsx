import { Icon } from "@/components/shared/Icon";
import { cn } from "@/lib/utils";

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] text-primary-hover">
          <Icon name="check" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-foreground" />
          {item}
        </li>
      ))}
    </ul>
  );
}
