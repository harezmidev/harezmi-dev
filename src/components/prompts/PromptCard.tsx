import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Prompt } from "@/types/content";

const MODEL_COLORS: Record<string, string> = {
  "GPT-4o": "bg-green-500/10 text-green-700 dark:text-green-400",
  "Claude": "bg-orange-500/10 text-orange-700 dark:text-orange-400",
  "Gemini": "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  "Herhangi": "bg-muted text-muted-foreground",
};

export function PromptCard({ prompt }: { prompt: Prompt }) {
  const modelColor = MODEL_COLORS[prompt.model] ?? MODEL_COLORS["Herhangi"];

  return (
    <Link
      href={`/prompts/${prompt.slug}`}
      className="group flex flex-col p-5 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/20 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${modelColor}`}>
          {prompt.model}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {prompt.category}
          </span>
          <ArrowUpRight
            size={14}
            className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
          />
        </div>
      </div>

      <h3 className="font-semibold text-sm group-hover:text-primary transition-colors mb-1.5 leading-snug">
        {prompt.title}
      </h3>
      <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-3 line-clamp-2">
        {prompt.description}
      </p>

      {prompt.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {prompt.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-1.5 py-0.5 rounded bg-accent text-accent-foreground"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
