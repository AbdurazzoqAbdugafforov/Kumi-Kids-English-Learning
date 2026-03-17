import type { Metadata } from "next";

const SITE_NAME = "KUMI KIDS";
const DEFAULT_TITLE = "KUMI KIDS — Gamified English Learning for Kids";
const DEFAULT_DESCRIPTION =
  "KUMI KIDS helps children learn English with bite-sized lessons, interactive games, tests, streaks, and XP rewards.";
const DEFAULT_OG_IMAGE = "/kumi-kids-logo.svg";

function normalizeUrl(rawUrl?: string | null): URL {
  if (!rawUrl) {
    return new URL("http://localhost:3000");
  }

  const withProtocol = /^https?:\/\//i.test(rawUrl)
    ? rawUrl
    : `https://${rawUrl}`;

  try {
    return new URL(withProtocol);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function getSiteUrl(): URL {
  return normalizeUrl(
    process.env.NEXT_PUBLIC_APP_URL ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.SITE_URL ||
      process.env.VERCEL_URL,
  );
}

export function absoluteUrl(pathname = "/"): string {
  return new URL(pathname, getSiteUrl()).toString();
}

type BuildPageMetadataInput = {
  title?: string;
  description?: string;
  pathname?: string;
  keywords?: string[];
  imagePath?: string;
  noIndex?: boolean;
  type?: "website" | "article";
};

export function buildPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  pathname = "/",
  keywords = [],
  imagePath = DEFAULT_OG_IMAGE,
  noIndex = false,
  type = "website",
}: BuildPageMetadataInput = {}): Metadata {
  const canonical = absoluteUrl(pathname);
  const image = absoluteUrl(imagePath);

  return {
    title: title ?? DEFAULT_TITLE,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: title ?? DEFAULT_TITLE,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} preview image`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? DEFAULT_TITLE,
      description,
      images: [image],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    category: "education",
  };
}

export const seoDefaults = {
  siteName: SITE_NAME,
  defaultTitle: DEFAULT_TITLE,
  defaultDescription: DEFAULT_DESCRIPTION,
};
