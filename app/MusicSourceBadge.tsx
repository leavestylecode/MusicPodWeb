import type { Locale } from "../lib/locales";
import { getProductCopy } from "../lib/product-dictionaries";

type MusicSourceBadgeProps = {
  locale: Locale;
  source: "apple-music" | "spotify";
};

export function MusicSourceBadge({ locale, source }: MusicSourceBadgeProps) {
  return (
    <span className={`music-source-badge music-source-badge-${source}`}>
      {source === "apple-music" ? getProductCopy(locale).recommended : "Beta"}
    </span>
  );
}
