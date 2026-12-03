import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code,
  Download,
  Globe,
  Link2,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  Smartphone,
  Sparkles,
  type LucideProps,
} from "lucide-react";

/**
 * Icons used across the site, keyed by the identifiers stored in JSON.
 * Stroke 1.8 matches the design's hand-drawn SVGs. GitHub and LinkedIn use the
 * same generic code/link glyphs as the design guide.
 */
const ICONS = {
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  "arrow-down": ArrowDown,
  "arrow-left": ArrowLeft,
  check: Check,
  download: Download,
  mail: Mail,
  phone: Phone,
  "map-pin": MapPin,
  whatsapp: MessageCircle,
  smartphone: Smartphone,
  monitor: Monitor,
  globe: Globe,
  sparkles: Sparkles,
  github: Code,
  linkedin: Link2,
  x: Link2,
  dribbble: Link2,
  youtube: Link2,
  website: Globe,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 16, strokeWidth = 1.8, ...props }: { name: IconName } & LucideProps) {
  const Component = ICONS[name];
  return <Component aria-hidden="true" size={size} strokeWidth={strokeWidth} {...props} />;
}
