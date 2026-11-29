import type { Metadata } from "next";
import { buildTopicMetadata, TopicGuidePage } from "../../TopicGuidePage";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return buildTopicMetadata(params, "offline-music-player");
}

export default function OfflineMusicPlayerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <TopicGuidePage params={params} slug="offline-music-player" />;
}
