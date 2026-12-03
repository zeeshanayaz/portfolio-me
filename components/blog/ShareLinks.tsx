import { Icon } from "@/components/shared/Icon";

/** Plain share links: no third-party scripts. */
export function ShareLinks({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "X", href: `https://x.com/intent/post?url=${u}&text=${t}` },
    { label: "Email", href: `mailto:?subject=${t}&body=${u}` },
  ];
  return (
    <div className="flex flex-col gap-3">
      <span className="font-mono text-xs tracking-[0.1em] text-subtle uppercase">Share</span>
      <ul className="flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={`Share on ${l.label}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong px-4 text-sm transition-colors duration-200 hover:border-foreground"
            >
              {l.label}
              <Icon name="arrow-up-right" size={14} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
