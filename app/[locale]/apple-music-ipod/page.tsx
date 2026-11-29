import type { Metadata } from "next";
import { buildTopicMetadata, TopicGuidePage } from "../../TopicGuidePage";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return buildTopicMetadata(params, "apple-music-ipod");
}

export default function AppleMusicIpodPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <TopicGuidePage params={params} slug="apple-music-ipod" />;
}
