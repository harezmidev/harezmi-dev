import type { Metadata } from "next";
import Link from "next/link";
import { getAllWritings } from "@/lib/content";
import { TagChip } from "@/components/projects/TagChip";
import { Clock } from "lucide-react";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Yazılar",
  description:
    "Yazılım geliştirme, yapay zeka ve ürün inşası üzerine notlar ve makaleler.",
};

export default function WritingPage() {
  const writings = getAllWritings();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Yazılar
        </h1>
        <p className="text-muted-foreground text-lg">
          Öğrendiklerimi, deneyimlerimi ve görüşlerimi paylaşıyorum.
        </p>
      </div>

      {writings.length === 0 ? (
        <p className="text-muted-foreground">Henüz yazı yok.</p>
      ) : (
        <div className="space-y-4">
          {writings.map((writing) => (
            <Link
              key={writing.slug}
              href={`/writing/${writing.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/20 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-semibold group-hover:text-primary transition-colors">
                  {writing.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {writing.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {writing.tags.map((tag) => (
                    <TagChip key={tag} tag={tag} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1 shrink-0">
                <span className="text-xs text-muted-foreground">
                  {formatDate(writing.date)}
                </span>
                {writing.readingTime && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {writing.readingTime}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
