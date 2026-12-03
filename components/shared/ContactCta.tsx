import { ButtonLink } from "@/components/shared/ButtonLink";
import { Container } from "@/components/shared/Container";
import { getPages } from "@/lib/data";

/** Closing "Have an app idea?" panel on a surface background. */
export function ContactCta() {
  const cta = getPages().home.cta;
  return (
    <section aria-labelledby="cta-title" className="reveal">
      <Container className="pt-4 pb-12 md:pt-18 md:pb-28">
        <div className="flex flex-col gap-4 rounded-[20px] bg-surface px-5.5 py-7 sm:p-12 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-8 md:rounded-3xl lg:p-18">
          <div className="flex max-w-155 flex-col gap-3.5">
            <h2 id="cta-title" className="text-cta font-bold">
              {cta.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}{" "}
                </span>
              ))}
            </h2>
            <p className="text-[15px] leading-relaxed text-muted sm:text-base">{cta.description}</p>
          </div>
          <ButtonLink href={cta.button.href} icon="arrow-up-right" size="lg" block>
            {cta.button.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
