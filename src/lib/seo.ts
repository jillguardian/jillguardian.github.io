export interface SeoInput {
  site: URL;
  pathname: string;
  siteName: string;
  title: string;
  description: string;
  image: { path: string; alt: string };
  indexable: boolean;
}

export interface Seo {
  canonicalUrl: string | null;
  noindex: boolean;
  openGraph: Record<string, string>;
  twitter: Record<string, string>;
}

export function buildSeo(input: SeoInput): Seo {
  const { site, pathname, siteName, title, description, image, indexable } =
    input;
  const url = new URL(pathname, site).href;
  const imageUrl = new URL(image.path, site).href;
  return {
    canonicalUrl: indexable ? url : null,
    noindex: !indexable,
    openGraph: {
      "og:type": "website",
      "og:site_name": siteName,
      "og:title": title,
      "og:description": description,
      ...(indexable && { "og:url": url }),
      "og:image": imageUrl,
      "og:image:alt": image.alt,
    },
    twitter: {
      "twitter:card": "summary",
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": imageUrl,
      "twitter:image:alt": image.alt,
    },
  };
}

export function buildPerson(input: {
  site: URL;
  name: string;
  jobTitle: string;
  imagePath: string;
  profiles: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: input.name,
    url: input.site.href,
    jobTitle: input.jobTitle,
    image: new URL(input.imagePath, input.site).href,
    sameAs: input.profiles,
  };
}
