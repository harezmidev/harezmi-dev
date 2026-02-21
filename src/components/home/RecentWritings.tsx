import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { TagChip } from "@/components/projects/TagChip";
import type { Writing } from "@/types/content";
import { formatDate } from "@/lib/utils";

interface Props {
  writings: Writing[];
}

export function RecentWritings({ writings }: Props) {
  if (writings.length === 0) return null;

  return (
    <section className="py-16 border-t border-border/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Son Yazılar
            </h2>
            <p className="text-muted-foreground mt-1">
              Geliştirme sürecinde öğrendiklerimi paylaşıyorum
            </p>
          </div>
          <Link
            href="/writing"
            className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Tümünü gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="space-y-4">
          {writings.map((writing) => (
            <Link
              key={writing.slug}
              href={`/writing/${writing.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/30 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <h3 className="font-medium group-hover:text-primary transition-colors line-clamp-1">
                  {writing.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                  {writing.description}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {writing.tags.slice(0, 2).map((tag) => (
                  <TagChip key={tag} tag={tag} />
                ))}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  {writing.readingTime && (
                    <>
                      <Clock className="h-3 w-3" />
                      {writing.readingTime}
                    </>
                  )}
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatDate(writing.date)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
