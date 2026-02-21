import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getAllWritings, getWritingBySlug } from "@/lib/content";
import { MDXContent } from "@/components/mdx/MDXContent";
import { TagChip } from "@/components/projects/TagChip";
import { SchemaOrg } from "@/components/seo/SchemaOrg";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllWritings().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const writing = getWritingBySlug(slug);
  if (!writing) return {};

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harezmi.dev";
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(writing.title)}&desc=${encodeURIComponent(writing.description)}&type=writing`;

  return {
    title: writing.title,
    description: writing.description,
    openGraph: {
      title: writing.title,
      description: writing.description,
      type: "article",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: writing.title,
      description: writing.description,
      images: [ogImage],
    },
  };
}

export default async function WritingDetailPage({ params }: Props) {
  const { slug } = await params;
  const writing = getWritingBySlug(slug);

  if (!writing) notFound();

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harezmi.dev";

  return (
    <>
      <SchemaOrg
        type="Article"
        headline={writing.title}
        description={writing.description}
        datePublished={writing.date}
        url={`${SITE_URL}/writing/${writing.slug}`}
        keywords={writing.tags}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        {/* Back */}
        <Link
          href="/writing"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Tüm Yazılar
        </Link>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4 text-sm text-muted-foreground">
            <time dateTime={writing.date}>{formatDate(writing.date)}</time>
            {writing.readingTime && (
              <>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {writing.readingTime}
                </span>
              </>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            {writing.title}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            {writing.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {writing.tags.map((tag) => (
              <TagChip key={tag} tag={tag} />
            ))}
          </div>
        </header>

        <Separator className="mb-8" />

        {/* Content */}
        {writing.content && <MDXContent source={writing.content} />}
      </div>
    </>
  );
}
