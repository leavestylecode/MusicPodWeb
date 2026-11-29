import type { Locale } from "./locales";
import type { CaptureScene } from "./product-captures";

export const SEO_TOPIC_SLUGS = [
  "apple-music-ipod",
  "offline-music-player",
  "cover-flow",
] as const;

export type SeoTopicSlug = (typeof SEO_TOPIC_SLUGS)[number];

export type SeoTopicSection = {
  id: string;
  title: string;
  paragraphs: ReadonlyArray<string>;
  steps?: ReadonlyArray<string>;
  items?: ReadonlyArray<string>;
  scene?: CaptureScene;
};

export type SeoTopicComparison = {
  id: string;
  title: string;
  intro: string;
  headers: readonly [string, string, string];
  rows: ReadonlyArray<readonly [string, string, string]>;
};

export type SeoTopicFaq = {
  question: string;
  answer: string;
};

export type SeoTopicCopy = {
  slug: SeoTopicSlug;
  navLabel: string;
  cardSummary: string;
  eyebrow: string;
  meta: {
    title: string;
    description: string;
    social: string;
  };
  h1: string;
  intro: string;
  comparison: SeoTopicComparison;
  sections: ReadonlyArray<SeoTopicSection>;
  faqTitle: string;
  faqs: ReadonlyArray<SeoTopicFaq>;
  mentions: ReadonlyArray<string>;
};

export type TopicUiLabels = {
  relatedHeading: string;
  exploreGuide: string;
  learnMore: string;
  homeLink: string;
  downloadHeading: string;
  appleMusicCta: string;
  spotifyCta: string;
  localMusicCta: string;
  clickWheelCta: string;
  coverFlowCta: string;
};

export const topicUiLabels: Record<Locale, TopicUiLabels> = {
  en: {
    relatedHeading: "More MusicPod guides",
    exploreGuide: "Read guide",
    learnMore: "Learn more",
    homeLink: "Product overview",
    downloadHeading: "Try it on your iPhone.",
    appleMusicCta: "Apple Music iPod guide",
    spotifyCta: "Spotify click wheel setup",
    localMusicCta: "Offline FLAC & MP3 guide",
    clickWheelCta: "Click wheel controls",
    coverFlowCta: "How Cover Flow works",
  },
  "zh-cn": {
    relatedHeading: "更多 MusicPod 指南",
    exploreGuide: "查看指南",
    learnMore: "了解更多",
    homeLink: "产品首页",
    downloadHeading: "在 iPhone 上体验 MusicPod",
    appleMusicCta: "Apple Music 转盘指南",
    spotifyCta: "Spotify 连接说明",
    localMusicCta: "离线本地 FLAC 指南",
    clickWheelCta: "点按式转盘操作",
    coverFlowCta: "Cover Flow 使用说明",
  },
  "zh-tw": {
    relatedHeading: "更多 MusicPod 指南",
    exploreGuide: "查看指南",
    learnMore: "了解更多",
    homeLink: "產品首頁",
    downloadHeading: "在 iPhone 上體驗 MusicPod",
    appleMusicCta: "Apple Music 轉盤指南",
    spotifyCta: "Spotify 連接說明",
    localMusicCta: "離線本機 FLAC 指南",
    clickWheelCta: "點按式轉盤操作",
    coverFlowCta: "Cover Flow 使用說明",
  },
  ja: {
    relatedHeading: "その他の MusicPod ガイド",
    exploreGuide: "ガイドを見る",
    learnMore: "詳しく見る",
    homeLink: "製品トップ",
    downloadHeading: "iPhone で MusicPod を試す",
    appleMusicCta: "Apple Music 連携ガイド",
    spotifyCta: "Spotify 再生の設定",
    localMusicCta: "オフライン FLAC ガイド",
    clickWheelCta: "クリックホイール操作",
    coverFlowCta: "Cover Flow の使い方",
  },
  ko: {
    relatedHeading: "더 많은 MusicPod 가이드",
    exploreGuide: "가이드 보기",
    learnMore: "자세히 보기",
    homeLink: "제품 홈",
    downloadHeading: "iPhone에서 MusicPod 시작하기",
    appleMusicCta: "Apple Music 휠 가이드",
    spotifyCta: "Spotify 연결 안내",
    localMusicCta: "오프라인 FLAC 가이드",
    clickWheelCta: "클릭 휠 사용법",
    coverFlowCta: "Cover Flow 안내",
  },
  es: {
    relatedHeading: "Más guías de MusicPod",
    exploreGuide: "Ver guía",
    learnMore: "Más información",
    homeLink: "Inicio del producto",
    downloadHeading: "Pruébalo en tu iPhone.",
    appleMusicCta: "Guía de Apple Music",
    spotifyCta: "Configurar Spotify",
    localMusicCta: "Guía offline FLAC y MP3",
    clickWheelCta: "Controles de la rueda",
    coverFlowCta: "Cómo funciona Cover Flow",
  },
  fr: {
    relatedHeading: "Autres guides MusicPod",
    exploreGuide: "Lire le guide",
    learnMore: "En savoir plus",
    homeLink: "Présentation",
    downloadHeading: "Essayez MusicPod sur iPhone.",
    appleMusicCta: "Guide Apple Music",
    spotifyCta: "Configurer Spotify",
    localMusicCta: "Guide FLAC hors ligne",
    clickWheelCta: "Utiliser la molette",
    coverFlowCta: "Découvrir Cover Flow",
  },
  de: {
    relatedHeading: "Weitere MusicPod-Anleitungen",
    exploreGuide: "Anleitung lesen",
    learnMore: "Mehr erfahren",
    homeLink: "Produktübersicht",
    downloadHeading: "Auf dem iPhone ausprobieren.",
    appleMusicCta: "Apple Music Anleitung",
    spotifyCta: "Spotify einrichten",
    localMusicCta: "Offline-FLAC-Anleitung",
    clickWheelCta: "Click Wheel bedienen",
    coverFlowCta: "Cover Flow nutzen",
  },
  "pt-br": {
    relatedHeading: "Mais guias do MusicPod",
    exploreGuide: "Ler guia",
    learnMore: "Saiba mais",
    homeLink: "Visão geral",
    downloadHeading: "Experimente no seu iPhone.",
    appleMusicCta: "Guia do Apple Music",
    spotifyCta: "Configurar o Spotify",
    localMusicCta: "Guia offline FLAC e MP3",
    clickWheelCta: "Usar a click wheel",
    coverFlowCta: "Como usar o Cover Flow",
  },
};
