"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { PromptCard } from "@/components/prompts/PromptCard";
import type { Prompt } from "@/types/content";

const CATEGORIES = ["Tümü", "Kod", "Yazı", "Analiz", "Verimlilik", "Eğitim", "Görsel", "Genel"];
const MODELS = ["Tümü", "GPT-4o", "Claude", "Gemini", "Herhangi"];

export function PromptsClient({ prompts }: { prompts: Prompt[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tümü");
  const [model, setModel] = useState("Tümü");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return prompts
      .filter((p) => category === "Tümü" || p.category === category)
      .filter((p) => model === "Tümü" || p.model === model)
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
  }, [prompts, search, category, model]);

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="text"
          placeholder="Prompt ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                category === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 sm:border-l sm:border-border sm:pl-3">
          {MODELS.map((m) => (
            <button
              key={m}
              onClick={() => setModel(m)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                model === m
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((prompt) => (
            <PromptCard key={prompt.slug} prompt={prompt} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground text-sm">
          Bu kriterlere uyan prompt bulunamadı.
        </div>
      )}
    </div>
  );
}
