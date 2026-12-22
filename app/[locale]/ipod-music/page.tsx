import type { Metadata } from "next";
import { AppStoreBadge } from "../../AppStoreBadge";
import { MusicSourceBadge } from "../../MusicSourceBadge";
import { PortfolioLinks } from "../../PortfolioLinks";
import { ProductCapture } from "../../ProductCapture";
import { getProductCopy } from "../../../lib/product-dictionaries";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../SiteHeader";
import "../../guide-page.css";
import { appStoreUrl } from "../../../lib/app-store";
import { getDictionary } from "../../../lib/dictionaries";
import { getIpodMusicDictionary } from "../../../lib/ipod-music-dictionaries";
import { getPrivacyDictionary } from "../../../lib/privacy-dictionaries";
import { getSeoTopicsForLocale, getTopicUiLabels } from "../../../lib/seo-topics";
import { isLocale, localeDetails, localePath, locales, type Locale } from "../../../lib/locales";
import {
  DEVELOPER_BRAND,
  DEVELOPER_URL,
  GUIDE_PUBLISHED_ISO,
  developerHomeUrl,
  languageAlternates,
  SITE_CONTENT_UPDATED,
  SITE_CONTENT_UPDATED_ISO,
  SITE_NAME,
  SITE_OG_IMAGE,
  siteUrl,
} from "../../../lib/site";
import { buildGuideStructuredData, serializeJsonLd } from "../../../lib/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    return {
      title: "Page not found — MusicPod",
      robots: { index: false, follow: false },
    };
  }

  const locale: Locale = rawLocale;
  const messages = getIpodMusicDictionary(locale);
  const canonicalPath = localePath(locale, "/ipod-music");

  return {
    title: messages.meta.title,
    description: messages.meta.description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: siteUrl(canonicalPath),
      languages: languageAlternates("/ipod-music"),
    },
    openGraph: {
      type: "article",
      publishedTime: GUIDE_PUBLISHED_ISO,
      modifiedTime: SITE_CONTENT_UPDATED_ISO,
      authors: [DEVELOPER_URL],
      locale: localeDetails[locale].openGraphLocale,
      alternateLocale: locales
        .filter((entry) => entry !== locale)
        .map((entry) => localeDetails[entry].openGraphLocale),
      siteName: SITE_NAME,
      title: messages.meta.title,
      description: messages.meta.social,
      url: siteUrl(canonicalPath),
      images: [{ url: SITE_OG_IMAGE, width: 1200, height: 630, alt: messages.meta.title, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: messages.meta.title,
      description: messages.meta.social,
      images: [SITE_OG_IMAGE],
    },
  };
}

export default async function IpodMusicPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const siteMessages = getDictionary(locale);
  const privacyMessages = getPrivacyDictionary(locale);
  const messages = getIpodMusicDictionary(locale);
  const topics = getSeoTopicsForLocale(locale);
  const topicUi = getTopicUiLabels(locale);
  const home = localePath(locale);
  const downloadHref = appStoreUrl(locale);
  const structuredData = buildGuideStructuredData(locale);

  return (
    <div className="site-shell privacy-shell guide-page">
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        type="application/ld+json"
      />

      <a className="skip-link" href="#main-content">{siteMessages.skip}</a>

      <SiteHeader locale={locale} />

      <main className="privacy-main" id="main-content" tabIndex={-1}>
        <section aria-labelledby="ipod-music-title" className="privacy-hero">
          <div className="privacy-hero-copy">
            <h1 id="ipod-music-title">{messages.pageLabel}</h1>
            <p className="privacy-intro">{messages.meta.description}</p>
            <p className="guide-updated">
              <time dateTime={SITE_CONTENT_UPDATED}>{SITE_CONTENT_UPDATED}</time>
            </p>
            <a
              aria-label={`${siteMessages.hero.primaryKicker} ${siteMessages.hero.primary}`}
              className="guide-store-link"
              href={downloadHref}
              rel="external noopener"
              target="_blank"
            >
              <AppStoreBadge locale={locale} />
            </a>
          </div>
        </section>

        <div className="privacy-layout">
          <nav aria-label={privacyMessages.contents} className="privacy-toc guide-toc">
            <h2>{privacyMessages.contents}</h2>
            <ol>
              {messages.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="privacy-document">
            {messages.sections.map((section) => (
              <section className="privacy-section" id={section.id} key={section.id}>
                <h2>
                  {section.title}
                  {section.id === "spotify" && <MusicSourceBadge locale={locale} source="spotify" />}
                </h2>
                <div className="privacy-section-body">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.steps ? (
                    <ol className="guide-steps">
                      {section.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  ) : null}
                  {section.items ? (
                    <ul>
                      {section.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  ) : null}
                  {section.id === "click-wheel" ? (
                    <figure className="guide-screenshot">
                      <ProductCapture alt={getProductCopy(locale).captures.home} locale={locale} scene="home" />
                    </figure>
                  ) : null}
                </div>
              </section>
            ))}

            <section aria-labelledby="related-guides-title" className="privacy-section guide-related">
              <h2 id="related-guides-title">{topicUi.relatedHeading}</h2>
              <div className="privacy-section-body">
                <div className="guide-related-grid">
                  {topics.map((topic) => (
                    <Link className="guide-related-card" href={`${home}/${topic.slug}`} key={topic.slug}>
                      <strong>{topic.navLabel}</strong>
                      <span>{topic.cardSummary}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>

      <footer className="site-footer">
        <PortfolioLinks locale={locale} />
        <p>© 2026 MusicPod</p>
        <div className="footer-meta">
          <Link className="footer-link" href={home}>{topicUi.homeLink}</Link>
          {topics.map((topic) => (
            <Link className="footer-link" href={`${home}/${topic.slug}`} key={topic.slug}>
              {topic.navLabel}
            </Link>
          ))}
          <Link className="footer-link" href={`${home}/privacy`}>{siteMessages.footer.privacy}</Link>
          <a
            className="footer-link"
            href={developerHomeUrl(locale)}
            rel="author external noopener"
            target="_blank"
          >
            {DEVELOPER_BRAND}
          </a>
          <a className="footer-link" href={downloadHref} rel="external noopener" target="_blank">App Store</a>
        </div>
      </footer>
    </div>
  );
}
