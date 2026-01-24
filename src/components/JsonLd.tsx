import { portfolioData } from "@/lib/StaticData";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.hero.name,
    jobTitle: portfolioData.hero.title,
    url: "https://rajeshkumar.dev",
    sameAs: [
      portfolioData.hero.socialLinks.github,
      portfolioData.hero.socialLinks.linkedin,
    ],
    description: portfolioData.hero.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: portfolioData.hero.location,
      addressCountry: "IN",
    },
    knowsAbout: portfolioData.about.keywords.primary,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
