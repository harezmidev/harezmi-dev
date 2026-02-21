import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harezmi.dev";
const SITE_NAME = "harezmi.dev";
const DEFAULT_DESCRIPTION =
  "Yazılım geliştirici, ürün inşaatçısı. Yapay zeka, fintech ve geliştirici araçları üzerine projeler.";

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  type = "website",
  image,
}: {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
  image?: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const url = `${SITE_URL}${path}`;
  const ogImage =
    image ??
    `${SITE_URL}/api/og?title=${encodeURIComponent(title ?? SITE_NAME)}&desc=${encodeURIComponent(description)}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
      creator: "@harezmidev",
    },
  };
}
