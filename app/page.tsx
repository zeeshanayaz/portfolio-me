import { AboutPreview } from "@/components/home/AboutPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { Domains } from "@/components/home/Domains";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Stats } from "@/components/home/Stats";
import { TechPreview } from "@/components/home/TechPreview";
import { ContactCta } from "@/components/shared/ContactCta";
import { JsonLd } from "@/components/shared/JsonLd";
import { getSite, getSocialLinks } from "@/lib/data";

export default function HomePage() {
  const site = getSite();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.role,
          description: site.description,
          url: site.url,
          email: `mailto:${site.email}`,
          sameAs: getSocialLinks().map((s) => s.url),
        }}
      />
      <Hero />
      <Stats />
      <Domains />
      <FeaturedProjects />
      <Process />
      <TechPreview />
      <AboutPreview />
      <BlogPreview />
      <ContactCta />
    </>
  );
}
