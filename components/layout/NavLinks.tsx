"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LinkItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation. The current section is bold and underlined, as in Header.dc.html. */
export function NavLinks({ links }: { links: LinkItem[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {links.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center px-3.5 text-sm underline-offset-8 transition-colors duration-200",
                active
                  ? "font-semibold text-foreground underline decoration-[1.5px]"
                  : "font-medium text-muted hover:text-foreground hover:underline hover:decoration-border-strong",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
