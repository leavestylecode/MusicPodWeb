import type { Locale } from "./locales";
import { appleMusicTopicByLocale } from "./seo-topic-apple-music";
import { coverFlowTopicByLocale } from "./seo-topic-cover-flow";
import { offlineTopicByLocale } from "./seo-topic-offline";
import {
  SEO_TOPIC_SLUGS,
  topicUiLabels,
  type SeoTopicCopy,
  type SeoTopicSlug,
  type TopicUiLabels,
} from "./seo-topic-types";

export { SEO_TOPIC_SLUGS, type SeoTopicCopy, type SeoTopicSlug, type TopicUiLabels };

const topicsBySlug: Record<SeoTopicSlug, Record<Locale, SeoTopicCopy>> = {
  "apple-music-ipod": appleMusicTopicByLocale,
  "offline-music-player": offlineTopicByLocale,
  "cover-flow": coverFlowTopicByLocale,
};

export function isSeoTopicSlug(value: string): value is SeoTopicSlug {
  return SEO_TOPIC_SLUGS.includes(value as SeoTopicSlug);
}

export function getSeoTopic(locale: Locale, slug: SeoTopicSlug): SeoTopicCopy {
  return topicsBySlug[slug][locale];
}

export function getSeoTopicsForLocale(locale: Locale): ReadonlyArray<SeoTopicCopy> {
  return SEO_TOPIC_SLUGS.map((slug) => topicsBySlug[slug][locale]);
}

export function getTopicUiLabels(locale: Locale): TopicUiLabels {
  return topicUiLabels[locale];
}
