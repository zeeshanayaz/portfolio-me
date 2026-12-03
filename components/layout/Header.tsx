import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { NavLinks } from "@/components/layout/NavLinks";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Wordmark } from "@/components/layout/Wordmark";
import { getNavigation, getSite, getSocialLinks } from "@/lib/data";

export function Header() {
  const site = getSite();
  const nav = getNavigation();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex min-h-16 max-w-page items-center justify-between gap-8 px-5 sm:px-6 md:min-h-18">
        <Wordmark brand={site.brand} className="text-xl md:text-[22px]" />
        <div className="hidden md:block">
          <NavLinks links={nav.primary} />
        </div>
        <Link
          href={nav.cta.href}
          className="hidden h-10 items-center gap-2 rounded-button bg-foreground px-4 text-sm font-medium text-background transition duration-200 hover:bg-primary-hover motion-safe:hover:-translate-y-px md:inline-flex"
        >
          {nav.cta.label}
          <Icon name="arrow-right" size={14} />
        </Link>
        <MobileMenu
          brand={site.brand}
          links={[{ label: "Home", href: "/" }, ...nav.primary]}
          cta={nav.cta}
          availability={site.availability.available ? site.availability.short : undefined}
          social={getSocialLinks()}
        />
      </nav>
    </header>
  );
}
