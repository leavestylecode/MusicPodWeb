import type { MetadataRoute } from "next";
import { localePath, locales } from "../lib/locales";
import { privacyPolicyConfig } from "../lib/privacy-config";
import { SEO_TOPIC_SLUGS } from "../lib/seo-topics";
import { languageAlternates, SITE_CONTENT_UPDATED, siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const homeLanguages = languageAlternates();
  const privacyLanguages = languageAlternates("/privacy");
  const guideLanguages = languageAlternates("/ipod-music");
  const topicEntries = SEO_TOPIC_SLUGS.flatMap((slug) => {
    const suffix = `/${slug}`;
    const languages = languageAlternates(suffix);
    return locales.map((locale) => ({
      url: siteUrl(localePath(locale, suffix)),
      lastModified: new Date(SITE_CONTENT_UPDATED),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? 0.85 : 0.75,
      alternates: { languages },
    }));
  });

  return [
    ...locales.map((locale) => ({
      url: siteUrl(localePath(locale)),
      lastModified: new Date(SITE_CONTENT_UPDATED),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? 1 : 0.9,
      alternates: { languages: homeLanguages },
    })),
    ...locales.map((locale) => ({
      url: siteUrl(localePath(locale, "/ipod-music")),
      lastModified: new Date(SITE_CONTENT_UPDATED),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? 0.8 : 0.7,
      alternates: { languages: guideLanguages },
    })),
    ...topicEntries,
    ...locales.map((locale) => ({
      url: siteUrl(localePath(locale, "/privacy")),
      lastModified: new Date(privacyPolicyConfig.lastUpdated),
      changeFrequency: "yearly" as const,
      priority: locale === "en" ? 0.5 : 0.4,
      alternates: { languages: privacyLanguages },
    })),
  ];
}
