"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Icon } from "@/components/shared/Icon";
import { isActive } from "@/components/layout/NavLinks";
import type { LinkItem, SocialLink } from "@/lib/types";

interface MobileMenuProps {
  brand: string;
  links: LinkItem[];
  cta: LinkItem;
  availability?: string;
  social: SocialLink[];
}

/**
 * Full-screen dark menu for small screens (MobileMenu.dc.html).
 * A native modal <dialog> gives focus trapping, Escape to close and an inert page.
 */
export function MobileMenu({ brand, links, cta, availability, social }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  // Lock page scroll while the menu is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const sync = () => document.documentElement.classList.toggle("overflow-hidden", dialog.open);
    const observer = new MutationObserver(sync);
    observer.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="inline-flex size-11 items-center justify-center rounded-button border border-border text-foreground md:hidden"
      >
        <Menu size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-neutral-950 p-0 text-neutral-50 backdrop:bg-transparent open:flex open:flex-col md:hidden motion-safe:open:animate-enter"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-800 px-5">
          <Link href="/" onClick={close} className="text-xl font-bold tracking-[-0.04em]">
            {brand}
            <span className="text-neutral-500">.</span>
          </Link>
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            autoFocus
            className="inline-flex size-11 items-center justify-center rounded-button border border-neutral-700 focus-visible:outline-neutral-50"
          >
            <X size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-y-auto px-5 py-6">
          {links.map((link, index) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className="flex min-h-17 items-center justify-between border-b border-neutral-900 text-[34px] font-bold tracking-[-0.04em] focus-visible:outline-neutral-50"
              >
                <span className="inline-flex items-baseline gap-3.5">
                  <span className="font-mono text-xs font-normal tracking-normal text-neutral-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={active ? "underline decoration-2 underline-offset-8" : undefined}>{link.label}</span>
                </span>
                <Icon name="arrow-up-right" size={20} className="text-neutral-400" />
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col gap-4 px-5 pt-5 pb-8">
          <Link
            href={cta.href}
            onClick={close}
            className="inline-flex h-13 items-center justify-center gap-2.5 rounded-button bg-neutral-50 text-[15px] font-semibold text-neutral-950 focus-visible:outline-neutral-50"
          >
            {cta.label}
            <Icon name="arrow-right" />
          </Link>
          <div className="flex items-center justify-between gap-4 text-[13px] text-neutral-400">
            {availability ? (
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="size-[7px] rounded-full bg-green-500" />
                {availability}
              </span>
            ) : (
              <span />
            )}
            <span className="flex gap-3">
              {social.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center hover:text-neutral-50 focus-visible:outline-neutral-50"
                >
                  {s.platform}
                </a>
              ))}
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
}
