import type { Metadata } from "next";

export const SITE_NAME = "SM Solutions";

// Public URL of the live site, used for canonical links and Open Graph URLs.
// Override with NEXT_PUBLIC_SITE_URL if the site is served from another domain.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://smsolutions.in";

const BASE_KEYWORDS = ["SM Solutions", "digital agency India", "digital growth partner"];

/**
 * Builds per-page metadata: <title>, meta description, keywords, canonical URL,
 * Open Graph and Twitter tags.
 *
 * @param title       Page title. The root layout appends " | SM Solutions".
 * @param description Meta description (aim for 120–160 characters).
 * @param path        Route path, e.g. "/about". Used for the canonical URL.
 * @param keywords    Page-specific keywords, merged with the site-wide ones.
 */
export function createPageMetadata(
  title: string,
  description: string,
  path: string,
  keywords: string[] = []
): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    keywords: [...keywords, ...BASE_KEYWORDS],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
