interface SoftwareApplicationProps {
  type: "SoftwareApplication";
  name: string;
  description: string;
  url?: string;
  datePublished: string;
  keywords?: string[];
}

interface ArticleProps {
  type: "Article";
  headline: string;
  description: string;
  datePublished: string;
  url: string;
  keywords?: string[];
}

type SchemaProps = SoftwareApplicationProps | ArticleProps;

export function SchemaOrg(props: SchemaProps) {
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harezmi.dev";

  let schema: Record<string, unknown>;

  if (props.type === "SoftwareApplication") {
    schema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: props.name,
      description: props.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      datePublished: props.datePublished,
      keywords: props.keywords?.join(", "),
      url: props.url ?? SITE_URL,
      author: {
        "@type": "Person",
        name: "harezmi",
        url: SITE_URL,
      },
    };
  } else {
    schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: props.headline,
      description: props.description,
      datePublished: props.datePublished,
      url: props.url,
      keywords: props.keywords?.join(", "),
      author: {
        "@type": "Person",
        name: "harezmi",
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: "harezmi.dev",
        url: SITE_URL,
      },
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
