import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppStoreBadge } from "./AppStoreBadge";
import { MusicSourceBadge } from "./MusicSourceBadge";
import { PortfolioLinks } from "./PortfolioLinks";
import { ProductCapture } from "./ProductCapture";
import { SiteHeader } from "./SiteHeader";
import "./guide-page.css";
import { appStoreUrl } from "../lib/app-store";
import { getDictionary } from "../lib/dictionaries";
import { getIpodMusicDictionary } from "../lib/ipod-music-dictionaries";
import { isLocale, localeDetails, localePath, locales, type Locale } from "../lib/locales";
import { getPrivacyDictionary } from "../lib/privacy-dictionaries";
import type { CaptureScene } from "../lib/product-captures";
import { getProductCopy } from "../lib/product-dictionaries";
import {
  getSeoTopic,
  getSeoTopicsForLocale,
  getTopicUiLabels,
  type SeoTopicSlug,
} from "../lib/seo-topics";
import {
  DEVELOPER_BRAND,
  DEVELOPER_URL,
  SITE_CONTENT_UPDATED,
  SITE_CONTENT_UPDATED_ISO,
  SITE_NAME,
  SITE_OG_IMAGE,
  TOPIC_PUBLISHED_ISO,
  developerHomeUrl,
  languageAlternates,
  siteUrl,
} from "../lib/site";
import { buildTopicStructuredData, serializeJsonLd } from "../lib/structured-data";

function captureAlt(locale: Locale, scene: CaptureScene) {
  const captures = getProductCopy(locale).captures;
  return scene === "cover-flow" ? captures.coverFlow : captures[scene];
}

export async function buildTopicMetadata(
  params: Promise<{ locale: string }>,
  slug: SeoTopicSlug,
): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    return {
      title: "Page not found — MusicPod",
      robots: { index: false, follow: false },
    };
  }

  const locale: Locale = rawLocale;
  const topic = getSeoTopic(locale, slug);
  const routeSuffix = `/${slug}`;
  const canonicalPath = localePath(locale, routeSuffix);

  return {
    title: topic.meta.title,
    description: topic.meta.description,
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
      languages: languageAlternates(routeSuffix),
    },
    openGraph: {
      type: "article",
      publishedTime: TOPIC_PUBLISHED_ISO,
      modifiedTime: SITE_CONTENT_UPDATED_ISO,
      authors: [DEVELOPER_URL],
      locale: localeDetails[locale].openGraphLocale,
      alternateLocale: locales
        .filter((entry) => entry !== locale)
        .map((entry) => localeDetails[entry].openGraphLocale),
      siteName: SITE_NAME,
      title: topic.meta.title,
      description: topic.meta.social,
      url: siteUrl(canonicalPath),
      images: [
        {
          url: SITE_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: topic.meta.title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: topic.meta.title,
      description: topic.meta.social,
      images: [SITE_OG_IMAGE],
    },
  };
}

export async function TopicGuidePage({
  params,
  slug,
}: {
  params: Promise<{ locale: string }>;
  slug: SeoTopicSlug;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const locale: Locale = rawLocale;
  const siteMessages = getDictionary(locale);
  const privacyMessages = getPrivacyDictionary(locale);
  const guideMessages = getIpodMusicDictionary(locale);
  const topic = getSeoTopic(locale, slug);
  const allTopics = getSeoTopicsForLocale(locale);
  const relatedTopics = allTopics.filter((entry) => entry.slug !== slug);
  const ui = getTopicUiLabels(locale);
  const home = localePath(locale);
  const downloadHref = appStoreUrl(locale);
  const structuredData = buildTopicStructuredData(locale, slug);

  const tocItems = [
    { id: topic.comparison.id, title: topic.comparison.title },
    ...topic.sections.map((section) => ({ id: section.id, title: section.title })),
    { id: "faq", title: topic.faqTitle },
  ];

  return (
    <div className="site-shell privacy-shell guide-page">
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        type="application/ld+json"
      />

      <a className="skip-link" href="#main-content">{siteMessages.skip}</a>

      <SiteHeader locale={locale} />

      <main className="privacy-main" id="main-content" tabIndex={-1}>
        <section aria-labelledby="topic-title" className="privacy-hero">
          <div className="privacy-hero-copy">
            <p className="guide-eyebrow">{topic.eyebrow}</p>
            <h1 id="topic-title">{topic.h1}</h1>
            <p className="privacy-intro">{topic.intro}</p>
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
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="privacy-document">
            <section className="privacy-section" id={topic.comparison.id}>
              <h2>{topic.comparison.title}</h2>
              <div className="privacy-section-body">
                <p>{topic.comparison.intro}</p>
                <div className="guide-table-wrap">
                  <table className="guide-comparison">
                    <thead>
                      <tr>
                        {topic.comparison.headers.map((header) => (
                          <th key={header} scope="col">{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {topic.comparison.rows.map((row) => (
                        <tr key={row[0]}>
                          <th scope="row">{row[0]}</th>
                          <td>{row[1]}</td>
                          <td>{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {topic.sections.map((section) => (
              <section className="privacy-section" id={section.id} key={section.id}>
                <h2>
                  {section.title}
                  {(section.id === "apple-music" || section.id === "spotify") && (
                    <MusicSourceBadge locale={locale} source={section.id} />
                  )}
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
                  {section.scene ? (
                    <figure className="guide-screenshot">
                      <ProductCapture alt={captureAlt(locale, section.scene)} locale={locale} scene={section.scene} />
                    </figure>
                  ) : null}
                </div>
              </section>
            ))}

            <section className="privacy-section" id="faq">
              <h2>{topic.faqTitle}</h2>
              <div className="privacy-section-body">
                <div className="faq-list guide-faq-list">
                  {topic.faqs.map((item) => (
                    <details className="faq-item" key={item.question}>
                      <summary className="faq-question">
                        <h3>{item.question}</h3>
                        <span aria-hidden="true" className="faq-toggle" />
                      </summary>
                      <p className="faq-answer">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>

            <section aria-labelledby="related-guides-title" className="privacy-section guide-related">
              <h2 id="related-guides-title">{ui.relatedHeading}</h2>
              <div className="privacy-section-body">
                <div className="guide-related-grid">
                  <Link className="guide-related-card" href={`${home}/ipod-music`}>
                    <strong>{guideMessages.pageLabel}</strong>
                    <span>{guideMessages.meta.social}</span>
                  </Link>
                  {relatedTopics.map((entry) => (
                    <Link className="guide-related-card" href={`${home}/${entry.slug}`} key={entry.slug}>
                      <strong>{entry.navLabel}</strong>
                      <span>{entry.cardSummary}</span>
                    </Link>
                  ))}
                  <Link className="guide-related-card" href={home}>
                    <strong>{ui.homeLink}</strong>
                    <span>{siteMessages.meta.social}</span>
                  </Link>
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
          <Link className="footer-link" href={home}>{ui.homeLink}</Link>
          <Link className="footer-link" href={`${home}/ipod-music`}>{guideMessages.pageLabel}</Link>
          {relatedTopics.map((entry) => (
            <Link className="footer-link" href={`${home}/${entry.slug}`} key={entry.slug}>
              {entry.navLabel}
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
