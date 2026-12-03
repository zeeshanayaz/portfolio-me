import { cn } from "@/lib/utils";

type Variant = "hero" | "contact" | "compact";

/**
 * Monochrome orbital illustration (hero and contact screens).
 * Pure SVG: the orbits rotate slowly only when motion is allowed, and the
 * static drawing is the fallback. "compact" is the simplified mobile version.
 */
export function OrbitIllustration({ variant = "hero", className }: { variant?: Variant; className?: string }) {
  const gradientId = `orbit-sphere-${variant}`;
  const strokeWidth = variant === "compact" ? 1.5 : 1;
  return (
    <svg viewBox="0 0 480 480" className={cn("block h-auto w-full", className)} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={gradientId} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#8f8f8f" />
          <stop offset="45%" stopColor="#262626" />
          <stop offset="100%" stopColor="#050505" />
        </radialGradient>
      </defs>
      {variant === "hero" && <circle cx="240" cy="240" r="232" fill="none" className="stroke-border" strokeWidth="1" />}
      <g className="origin-center motion-safe:animate-orbit">
        {variant === "contact" ? (
          <>
            <g transform="rotate(20 240 240)">
              <ellipse cx="240" cy="240" rx="225" ry="95" fill="none" className="stroke-input" strokeWidth={strokeWidth} />
              <circle cx="15" cy="240" r="6" className="fill-foreground" />
              <circle cx="240" cy="145" r="4" className="fill-foreground" />
            </g>
            <g transform="rotate(-50 240 240)">
              <ellipse cx="240" cy="240" rx="215" ry="80" fill="none" className="stroke-input" strokeWidth={strokeWidth} />
              <circle cx="455" cy="240" r="5" className="fill-foreground" />
            </g>
            <g transform="rotate(85 240 240)">
              <ellipse cx="240" cy="240" rx="200" ry="60" fill="none" className="stroke-border-strong" strokeWidth={strokeWidth} />
              <circle cx="240" cy="300" r="4" className="fill-foreground" />
            </g>
          </>
        ) : (
          <>
            <g transform="rotate(-28 240 240)">
              <ellipse cx="240" cy="240" rx="220" ry="86" fill="none" className="stroke-input" strokeWidth={strokeWidth} />
              <circle cx="20" cy="240" r={variant === "compact" ? 8 : 6} className="fill-foreground" />
              {variant === "hero" && <circle cx="460" cy="240" r="4" className="fill-foreground" />}
            </g>
            <g transform="rotate(62 240 240)">
              <ellipse cx="240" cy="240" rx="210" ry="70" fill="none" className="stroke-input" strokeWidth={strokeWidth} />
              {variant === "hero" && <circle cx="240" cy="170" r="4" className="fill-foreground" />}
              <circle cx="450" cy="240" r={variant === "compact" ? 7 : 5} className="fill-foreground" />
            </g>
            {variant === "hero" && (
              <g>
                <circle cx="240" cy="240" r="172" fill="none" className="stroke-border-strong" strokeWidth="1" strokeDasharray="3 6" />
                <circle cx="240" cy="68" r="3" className="fill-foreground" />
              </g>
            )}
          </>
        )}
      </g>
      {variant === "hero" && <ellipse cx="240" cy="338" rx="58" ry="7" className="fill-foreground" opacity="0.08" />}
      <circle cx="240" cy="240" r={variant === "hero" ? 78 : variant === "contact" ? 82 : 84} fill={`url(#${gradientId})`} />
    </svg>
  );
}
