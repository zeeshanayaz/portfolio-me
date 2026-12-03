import Link from "next/link";
import { cacheLife } from "next/cache";
import { Icon } from "@/components/shared/Icon";
import { getNavigation, getSite, getSocialLinks } from "@/lib/data";

/** The year the site was built. Cached, so the page stays fully static. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const pill =
  "inline-flex h-10 items-center gap-2 rounded-full border border-neutral-800 px-3.5 text-[13px] text-neutral-50 transition-colors duration-200 hover:border-neutral-500 focus-visible:outline-neutral-50";
const footLink = "inline-flex min-h-8 items-center text-sm text-neutral-400 transition-colors duration-200 hover:text-neutral-50 focus-visible:outline-neutral-50";

/** Dark footer (Footer.dc.html). Always dark, in both themes. */
export function Footer() {
  const site = getSite();
  const nav = getNavigation();
  const social = getSocialLinks();
  return (
    <footer className="border-t border-neutral-900 bg-neutral-950 text-neutral-50">
      <div className="mx-auto flex max-w-page flex-col gap-14 px-5 pt-18 pb-8 sm:px-6">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="flex max-w-90 flex-[1_1_300px] flex-col gap-4.5">
            <Link href="/" className="text-3xl font-bold tracking-[-0.04em] focus-visible:outline-neutral-50">
              {site.brand}
              <span className="text-neutral-500">.</span>
            </Link>
            <p className="text-[15px] leading-relaxed text-neutral-400">{site.footer.tagline}</p>
            <ul className="flex flex-wrap gap-2">
              {social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.platform} profile`} className={pill}>
                    <Icon name={s.icon} size={15} />
                    {s.platform}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className={pill}>
                  <Icon name="mail" size={15} />
                  Email
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Footer" className="grid flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-8">
            {nav.footer.map((group) => (
              <div key={group.title} className="flex flex-col gap-2.5">
                <h2 className="mb-1 text-[15px] font-semibold">{group.title}</h2>
                <ul className="flex flex-col gap-1.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={footLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-col gap-3.5">
              <h2 className="text-[15px] font-semibold">{nav.footerContact.title}</h2>
              <p className="text-sm leading-relaxed text-neutral-400">{site.availability.detail}</p>
              <Link
                href={nav.footerContact.href}
                className="group inline-flex h-11.5 items-center justify-between gap-2.5 rounded-button border border-neutral-800 pr-2 pl-4 text-sm transition-colors duration-200 hover:border-neutral-500 focus-visible:outline-neutral-50"
              >
                {nav.footerContact.label}
                <span className="inline-flex size-8 items-center justify-center rounded-[7px] bg-neutral-50 text-neutral-950">
                  <Icon name="arrow-right" size={14} strokeWidth={2} className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </nav>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-neutral-800 pt-6 text-[13px] text-neutral-400">
          <span>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </span>
          <span>{site.footer.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
