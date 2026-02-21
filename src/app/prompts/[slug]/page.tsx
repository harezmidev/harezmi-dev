import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPrompts, getPromptBySlug } from "@/lib/content";
import { MDXContent } from "@/components/mdx/MDXContent";
import { PromptActions } from "@/components/prompts/PromptActions";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  return getAllPrompts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prompt = getPromptBySlug(slug);
  if (!prompt) return {};
  return {
    title: prompt.title,
    description: prompt.description,
  };
}

export default async function PromptDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prompt = getPromptBySlug(slug);
  if (!prompt) notFound();

  const MODEL_COLORS: Record<string, string> = {
    "GPT-4o": "bg-green-500/10 text-green-700 dark:text-green-400",
    "Claude": "bg-orange-500/10 text-orange-700 dark:text-orange-400",
    "Gemini": "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    "Herhangi": "bg-muted text-muted-foreground",
  };
  const modelColor = MODEL_COLORS[prompt.model] ?? MODEL_COLORS["Herhangi"];

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      {/* Back link */}
      <a
        href="/prompts"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        ← Prompt Kütüphanesi
      </a>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${modelColor}`}>
            {prompt.model}
          </span>
          <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
            {prompt.category}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatDate(prompt.date)}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          {prompt.title}
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          {prompt.description}
        </p>

        {prompt.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-md bg-accent text-accent-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Interactive prompt area */}
      <div className="mb-10">
        <h2 className="text-base font-semibold mb-4">Prompt</h2>
        <PromptActions promptText={prompt.promptText} />
      </div>

      {/* MDX explanation */}
      {prompt.content?.trim() && (
        <div className="border-t border-border/40 pt-8">
          <h2 className="text-base font-semibold mb-4">Nasıl Kullanılır?</h2>
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <MDXContent source={prompt.content} />
          </div>
        </div>
      )}
    </div>
  );
}
