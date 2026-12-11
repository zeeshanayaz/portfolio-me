import type { Metadata } from "next";
import { Portrait } from "@/components/about/Portrait";
import { SplitSection } from "@/components/about/SplitSection";
import { Timeline } from "@/components/about/Timeline";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { CheckList } from "@/components/shared/CheckList";
import { Container } from "@/components/shared/Container";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageIntro } from "@/components/shared/PageIntro";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { getAbout, getEducation, getExperience, getPages, getSite, getSocialLinks, getTestimonials } from "@/lib/data";

const about = getAbout();

export const metadata: Metadata = {
  title: about.heading,
  description: about.shortBio,
  alternates: { canonical: "/about" },
  openGraph: { type: "profile", title: about.heading, description: about.shortBio, url: "/about" },
};

export default function AboutPage() {
  const site = getSite();
  const copy = getPages().about;
  const experience = getExperience();
  const education = getEducation();
  const testimonials = getTestimonials();
  const facts = [
    { label: "Name", value: about.fullName },
    { label: "Role", value: about.title },
    { label: "Based in", value: site.remote ? `${site.location} · ${site.remote}` : site.location },
    { label: "Experience", value: about.experienceSummary },
    { label: "Availability", value: site.availability.available ? site.availability.detail : undefined },
  ].filter((f) => f.value);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: about.fullName,
            jobTitle: site.role,
            description: about.shortBio,
            url: site.url,
            sameAs: getSocialLinks().map((s) => s.url),
          },
        }}
      />
      <section aria-label="Introduction">
        <Container className="flex flex-col items-center gap-12 pt-12 pb-16 md:pt-20 md:pb-24 lg:flex-row lg:gap-16">
          <div className="flex min-w-0 flex-col gap-6 lg:flex-[1_1_460px]">
            <PageIntro eyebrow={about.eyebrow} title={about.heading} />
            <p className="max-w-135 text-base leading-[1.65] text-secondary sm:text-lg">{about.shortBio}</p>
            {about.bio.map((p) => (
              <p key={p} className="max-w-135 text-base leading-[1.65] text-muted">
                {p}
              </p>
            ))}
            <CheckList items={about.highlights} />
            <dl className="grid max-w-135 gap-x-6 border-t border-border pt-5 text-sm sm:grid-cols-[120px_1fr]">
              {facts.map((f) => (
                <div key={f.label} className="contents">
                  <dt className="pt-2 font-semibold sm:pt-1.5">{f.label}</dt>
                  <dd className="pb-2 text-muted sm:py-1.5">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {site.resumeUrl && (
                <ButtonLink href={site.resumeUrl} icon="download" download block aria-label="Download my resume (PDF)">
                  Download resume
                </ButtonLink>
              )}
              <ButtonLink href="/contact" variant="secondary" icon="arrow-right" block>
                Work with me
              </ButtonLink>
              {site.availability.available && (
                <span className="hidden sm:inline-flex">
                  <StatusBadge>{site.availability.short}</StatusBadge>
                </span>
              )}
            </div>
          </div>
          <div className="flex w-full min-w-0 justify-center lg:flex-[1_1_380px]">
            <Portrait photo={about.photo} priority />
          </div>
        </Container>
      </section>

      {experience.length > 0 && (
        <SplitSection id="xp-title" eyebrow={copy.experience.eyebrow} title={copy.experience.title}>
          <Timeline
            showMonth
            entries={experience.map((e) => ({
              start: e.start,
              end: e.end,
              title: e.position,
              subtitle: [e.company, e.location, e.employmentType].filter(Boolean).join(" · "),
              summary: e.summary,
              points: e.achievements,
            }))}
          />
        </SplitSection>
      )}

      {education.length > 0 && (
        <SplitSection id="edu-title" eyebrow={copy.education.eyebrow} title={copy.education.title}>
          <Timeline
            entries={education.map((e) => ({
              start: e.start,
              end: e.end,
              title: e.field ? `${e.degree}, ${e.field}` : e.degree,
              subtitle: e.institution,
              summary: e.description,
            }))}
          />
        </SplitSection>
      )}

      <section aria-labelledby="values-title" className="reveal">
        <Container className="flex flex-col gap-8 pb-16 md:gap-10 md:pb-24">
          <SectionHeader id="values-title" eyebrow={copy.values.eyebrow} title={copy.values.title} size="md" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {about.values.map((v, i) => (
              <li key={v.title} className="flex flex-col gap-2.5 rounded-card border border-border p-6">
                <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-semibold">{v.title}</span>
                <span className="text-sm leading-relaxed text-muted">{v.description}</span>
              </li>
            ))}
          </ul>
          {about.interests?.length ? (
            <p className="text-[15px] text-muted">
              <span className="font-semibold text-foreground">Outside work: </span>
              {about.interests.join(" · ")}
            </p>
          ) : null}
        </Container>
      </section>

      {testimonials.length > 0 && (
        <section aria-labelledby="quotes-title" className="reveal">
          <Container className="flex flex-col gap-8 pb-16 md:pb-24">
            <SectionHeader id="quotes-title" eyebrow={copy.testimonials.eyebrow} title={copy.testimonials.title} size="md" />
            <ul className="grid gap-5 md:grid-cols-2">
              {testimonials.map((t) => (
                <li key={t.name}>
                  <figure className="flex h-full flex-col gap-5 rounded-card border border-border p-7">
                    <blockquote className="flex-1 text-lg leading-relaxed">&quot;{t.quote}&quot;</blockquote>
                    <figcaption className="text-sm text-muted">
                      <span className="font-semibold text-foreground">{t.name}</span> · {t.role}, {t.company}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section aria-labelledby="pr-title" className="reveal bg-surface">
        <Container className="flex flex-col gap-9 py-16 md:py-22">
          <SectionHeader id="pr-title" eyebrow={copy.process.eyebrow} title={copy.process.title} size="md" />
          <ProcessSteps onSurface />
        </Container>
      </section>
    </>
  );
}
