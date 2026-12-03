import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/shared/Container";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Icon, type IconName } from "@/components/shared/Icon";
import { OrbitIllustration } from "@/components/shared/OrbitIllustration";
import { getPages, getSite, getSocialLinks } from "@/lib/data";

const copy = getPages().contact;

export const metadata: Metadata = {
  title: "Contact",
  description: copy.description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact", description: copy.description, url: "/contact" },
};

export default function ContactPage() {
  const site = getSite();
  const channels: { icon: IconName; label: string; href?: string }[] = [
    { icon: "mail", label: site.email, href: `mailto:${site.email}` },
    ...(site.phone ? [{ icon: "phone" as const, label: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, "")}` }] : []),
    ...(site.whatsapp ? [{ icon: "whatsapp" as const, label: "WhatsApp", href: `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` }] : []),
    ...getSocialLinks().map((s) => ({ icon: s.icon, label: s.platform, href: s.url })),
    { icon: "map-pin", label: site.remote ? `${site.location} · ${site.remote}` : site.location },
  ];

  return (
    <Container className="flex flex-col gap-12 pt-12 pb-20 md:pt-18 md:pb-28 lg:flex-row lg:items-start">
      <div className="flex min-w-0 flex-col gap-5.5 lg:flex-[1_1_300px]">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h1 className="text-[clamp(44px,5.4vw,72px)] leading-[0.98] font-bold tracking-[-0.045em] motion-safe:animate-enter">
          {copy.titleLines.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h1>
        <p className="max-w-90 text-base leading-[1.65] text-muted">{copy.description}</p>
        <ul className="mt-2 flex flex-col gap-1">
          {channels.map((c) => (
            <li key={c.label}>
              {c.href ? (
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-11 items-center gap-3 text-[15px] hover:text-secondary"
                >
                  <Icon name={c.icon} size={18} />
                  {c.label}
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-3 text-[15px] text-muted">
                  <Icon name={c.icon} size={18} />
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="min-w-0 border-border lg:flex-[1.4_1_420px] lg:border-l lg:pl-[clamp(0px,3vw,48px)]">
        <ContactForm legend={copy.formLegend} projectTypes={copy.projectTypes} successTitle={copy.successTitle} successText={copy.successText} email={site.email} />
      </div>

      <div className="hidden min-w-0 justify-center self-center xl:flex xl:flex-[1_1_280px]">
        <OrbitIllustration variant="contact" className="max-w-90" />
      </div>
    </Container>
  );
}
