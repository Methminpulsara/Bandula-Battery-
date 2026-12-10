import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export interface CustomMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  locale?: "en" | "si";
  siPath?: string;
  enPath?: string;
}

const DEFAULT_OG_IMAGE = "/images/bandula/moratuwa-storefront.jpg";

export function buildPageMetadata(options: CustomMetadataOptions = {}): Metadata {
  const {
    title,
    description = siteConfig.description,
    path = "",
    keywords = siteConfig.keywords,
    type = "website",
    image = DEFAULT_OG_IMAGE,
    imageAlt = `${siteConfig.name} — Moratuwa & Mount Lavinia, Sri Lanka`,
    locale = "en",
    siPath,
    enPath,
  } = options;

  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const url = normalizedPath ? `${siteConfig.url}${normalizedPath}` : siteConfig.url;

  const hasBrandInTitle =
    title !== undefined &&
    (/bandula/i.test(title) || /chandula/i.test(title) || /බන්දුල/i.test(title) || /චන්දුල/i.test(title));

  const fullTitle = title
    ? hasBrandInTitle
      ? title
      : locale === "si"
        ? `${title} | බන්දුල බැටරි`
        : `${title} | Bandula Battery`
    : `${siteConfig.name} – ${siteConfig.tagline} | Moratuwa & Mount Lavinia`;

  const ogImageUrl = image.startsWith("http") ? image : `${siteConfig.url}${image}`;

  const languages: Record<string, string> = {};
  if (enPath !== undefined) {
    const cleanEn = enPath === "/" ? "" : enPath.startsWith("/") ? enPath : `/${enPath}`;
    languages["en-LK"] = `${siteConfig.url}${cleanEn}`;
    languages["x-default"] = `${siteConfig.url}${cleanEn}`;
  } else if (locale === "en") {
    languages["en-LK"] = url;
    languages["x-default"] = url;
  }

  if (siPath !== undefined) {
    const cleanSi = siPath.startsWith("/") ? siPath : `/${siPath}`;
    languages["si-LK"] = `${siteConfig.url}${cleanSi}`;
  }

  return {
    metadataBase: new URL(siteConfig.url),
    title: fullTitle,
    description,
    keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical: url,
      ...(Object.keys(languages).length > 0 ? { languages } : {}),
    },
    openGraph: {
      type,
      locale: locale === "si" ? "si_LK" : siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 900,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
