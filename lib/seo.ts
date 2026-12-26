import type { Metadata } from "next";
import { site } from "./site";
import { absoluteUrl } from "./utils";

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  published,
  updated,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  published?: string;
  updated?: string;
  noindex?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: site.brand,
      type,
      ...(type === "article" ? { publishedTime: published, modifiedTime: updated, authors: ["Collabnix"] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function techArticleLd(p: {
  title: string;
  description: string;
  path: string;
  published: string;
  updated: string;
  about?: string[];
  verification?: { status: string; device?: string; jetpack?: string; tested?: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: p.title,
    description: p.description,
    url: absoluteUrl(p.path),
    mainEntityOfPage: absoluteUrl(p.path),
    datePublished: p.published,
    dateModified: p.updated,
    inLanguage: "en",
    author: { "@type": "Organization", name: "Collabnix", url: site.collabnix },
    publisher: { "@type": "Organization", name: "Collabnix", url: site.collabnix, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
    ...(p.about ? { about: p.about.map((name) => ({ "@type": "Thing", name })) } : {}),
    ...(p.verification
      ? {
          proficiencyLevel: "Beginner",
          dependencies: p.verification.jetpack ? `JetPack ${p.verification.jetpack}` : undefined,
          additionalProperty: [
            { "@type": "PropertyValue", name: "validationStatus", value: p.verification.status },
            ...(p.verification.device ? [{ "@type": "PropertyValue", name: "testedOnDevice", value: p.verification.device }] : []),
            ...(p.verification.tested ? [{ "@type": "PropertyValue", name: "lastTested", value: p.verification.tested }] : []),
          ],
        }
      : {}),
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Collabnix",
  url: site.collabnix,
  sameAs: ["https://github.com/collabnix"],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.brand,
  url: site.url,
  description: site.description,
  publisher: { "@type": "Organization", name: "Collabnix", url: site.collabnix },
};
