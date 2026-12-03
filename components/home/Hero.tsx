import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { OrbitIllustration } from "@/components/shared/OrbitIllustration";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { getPages, getSite } from "@/lib/data";

export function Hero() {
  const { hero } = getPages().home;
  const { availability } = getSite();
  const badge = availability.available ? <StatusBadge>{availability.label}</StatusBadge> : null;

  return (
    <section aria-labelledby="hero-title">
      <Container className="flex flex-col gap-6 pt-8 pb-10 lg:flex-row lg:items-center lg:gap-12 lg:pt-18 lg:pb-12">
        <div className="flex min-w-0 flex-col gap-5.5 lg:order-1 lg:flex-[1_1_520px] lg:gap-7">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <span className="hidden lg:inline-flex">{badge}</span>
          </div>
          <h1 id="hero-title" className="text-display font-bold motion-safe:animate-enter">
            {hero.titleLines.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i < hero.titleLines.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="max-w-130 text-base leading-relaxed text-muted sm:text-lg">{hero.description}</p>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
            <ButtonLink href={hero.primaryCta.href} icon="arrow-down" block>
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary" icon="arrow-right" block>
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="-order-1 flex min-w-0 flex-col gap-6 lg:order-2 lg:flex-[1_1_360px] lg:items-center">
          <span className="self-start lg:hidden">{badge}</span>
          <OrbitIllustration variant="compact" className="mx-auto max-w-55 sm:max-w-70 lg:hidden" />
          <OrbitIllustration variant="hero" className="hidden max-w-120 lg:block" />
        </div>
      </Container>
    </section>
  );
}
