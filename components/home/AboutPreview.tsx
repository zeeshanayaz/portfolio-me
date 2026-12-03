import { ButtonLink } from "@/components/shared/ButtonLink";
import { CheckList } from "@/components/shared/CheckList";
import { Container } from "@/components/shared/Container";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { Portrait } from "@/components/about/Portrait";
import { getAbout, getPages, getSite } from "@/lib/data";

export function AboutPreview() {
  const about = getAbout();
  const site = getSite();
  const copy = getPages().home.about;
  return (
    <section aria-labelledby="about-preview-title" className="reveal">
      <Container className="flex flex-col items-center gap-10 py-14 md:flex-row md:gap-16 md:pt-24 md:pb-12">
        <Portrait photo={about.photo} className="max-w-90 md:flex-[0_1_400px]" />
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2 id="about-preview-title" className="text-h2 font-bold">
            {about.heading}
          </h2>
          <p className="max-w-135 text-base leading-relaxed text-secondary sm:text-lg">{about.shortBio}</p>
          <CheckList items={about.highlights} />
          <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
            {site.resumeUrl && (
              <ButtonLink href={site.resumeUrl} icon="download" download block aria-label="Download my resume (PDF)">
                Download resume
              </ButtonLink>
            )}
            <ButtonLink href="/about" variant="secondary" icon="arrow-right" block>
              {copy.linkLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
