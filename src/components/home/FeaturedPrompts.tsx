import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PromptCard } from "@/components/prompts/PromptCard";
import type { Prompt } from "@/types/content";

export function FeaturedPrompts({ prompts }: { prompts: Prompt[] }) {
  if (prompts.length === 0) return null;

  return (
    <section className="py-16 border-t border-border/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium text-primary uppercase tracking-wider">
                Prompt Kütüphanesi
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Öne Çıkan Promptlar
            </h2>
            <p className="text-muted-foreground mt-1">
              Yapay zeka araçlarını daha verimli kullanmak için hazır promptlar
            </p>
          </div>
          <Link
            href="/prompts"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Tümünü Gör
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {prompts.map((prompt) => (
            <PromptCard key={prompt.slug} prompt={prompt} />
          ))}
        </div>
      </div>
    </section>
  );
}
