import type { Metadata } from "next";
import { buildTopicMetadata, TopicGuidePage } from "../../TopicGuidePage";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  return buildTopicMetadata(params, "cover-flow");
}

export default function CoverFlowPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <TopicGuidePage params={params} slug="cover-flow" />;
}
