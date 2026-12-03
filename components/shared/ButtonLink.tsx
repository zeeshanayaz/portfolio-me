import Link from "next/link";
import { Icon, type IconName } from "@/components/shared/Icon";
import { assetPath } from "@/lib/format";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "text";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-foreground text-background hover:bg-primary-hover",
  secondary: "border border-foreground bg-background text-foreground hover:bg-surface",
  outline: "border border-border-strong bg-background text-foreground hover:bg-surface",
  text: "text-foreground hover:text-secondary",
};

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: IconName;
  size?: "md" | "lg";
  /** Full width below sm, as in the mobile design. */
  block?: boolean;
  className?: string;
  "aria-label"?: string;
  download?: boolean;
}

/**
 * Button-styled link. Internal routes use <Link>; external URLs open in a new tab.
 * Buttons are 48px tall (52px for lg) with radius 10, per the design foundations.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  size = "md",
  block,
  className,
  download,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 text-[15px] font-medium transition duration-200",
    variant !== "text" && "rounded-button motion-safe:hover:-translate-y-px",
    variant !== "text" && (size === "lg" ? "h-13 px-6.5" : "h-12 px-5.5"),
    variant === "text" && "min-h-11 gap-2",
    block && "w-full sm:w-auto",
    VARIANTS[variant],
    className,
  );
  const content = (
    <>
      {children}
      {icon && (
        <Icon
          name={icon}
          className={cn(
            "shrink-0 transition-transform duration-200",
            icon === "arrow-right" && "motion-safe:group-hover:translate-x-0.5",
          )}
        />
      )}
    </>
  );

  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external || download) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={external ? href : assetPath(href)}
        className={classes}
        download={download || undefined}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
