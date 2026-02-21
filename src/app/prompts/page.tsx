import type { Metadata } from "next";
import { getAllPrompts } from "@/lib/content";
import { PromptsClient } from "@/components/prompts/PromptsClient";

export const metadata: Metadata = {
  title: "Prompt Kütüphanesi",
  description:
    "Yapay zeka araçlarını daha verimli kullanmak için hazırlanmış, kopyala-kullan promptlar.",
};

export default function PromptsPage() {
  const prompts = getAllPrompts();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Prompt Kütüphanesi
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Yapay zeka araçlarını daha verimli kullanmak için hazırladığım promptlar.
          Kopyala, değişkenleri doldur, dene.
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          {prompts.length} prompt
        </p>
      </div>

      <PromptsClient prompts={prompts} />
    </div>
  );
}
