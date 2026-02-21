"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useTransition, useRef } from "react";
import type { PromptFrontmatter } from "@/lib/admin-content";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

interface Props {
  slug?: string;
  initialFrontmatter?: Partial<PromptFrontmatter>;
  initialContent?: string;
  action: (formData: FormData) => Promise<void>;
  submitLabel?: string;
}

export default function PromptForm({
  slug,
  initialFrontmatter,
  initialContent = "",
  action,
  submitLabel = "Kaydet",
}: Props) {
  const { resolvedTheme } = useTheme();
  const [isPending, startTransition] = useTransition();
  const contentRef = useRef(initialContent);

  const fm = initialFrontmatter ?? {};

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    startTransition(async () => {
      const fd = new FormData(form);
      fd.set("content", contentRef.current);
      await action(fd);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">Başlık *</label>
          <input
            type="text"
            name="title"
            defaultValue={fm.title ?? ""}
            required
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {!slug && (
          <div>
            <label className="block text-sm font-medium mb-1">Slug (otomatik)</label>
            <input
              type="text"
              name="slug"
              defaultValue=""
              placeholder="bos-birakabilirsiniz"
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        )}

        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">Açıklama *</label>
          <input
            type="text"
            name="description"
            defaultValue={fm.description ?? ""}
            required
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Model *</label>
          <select
            name="model"
            defaultValue={fm.model ?? "GPT-4o"}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {["GPT-4o", "Claude", "Gemini", "Herhangi"].map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Kategori *</label>
          <select
            name="category"
            defaultValue={fm.category ?? "Genel"}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {["Kod", "Yazı", "Analiz", "Verimlilik", "Eğitim", "Görsel", "Genel"].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Etiketler (virgülle)</label>
          <input
            type="text"
            name="tags"
            defaultValue={fm.tags?.join(", ") ?? ""}
            placeholder="code-review, refactoring"
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tarih *</label>
          <input
            type="date"
            name="date"
            defaultValue={fm.date ?? new Date().toISOString().split("T")[0]}
            required
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex items-center gap-2 pt-5">
          <input
            type="checkbox"
            id="featured"
            name="featured"
            value="true"
            defaultChecked={fm.featured}
            className="w-4 h-4 rounded border-border accent-primary"
          />
          <label htmlFor="featured" className="text-sm">Öne çıkan prompt</label>
        </div>
      </div>

      {/* Prompt Text */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Prompt Metni *
          <span className="ml-2 text-xs text-muted-foreground font-normal">
            Değişkenler için{" "}
            <code className="bg-muted px-1 rounded">{"{{DEĞİŞKEN}}"}</code> sözdizimini kullan
          </span>
        </label>
        <textarea
          name="promptText"
          defaultValue={fm.promptText ?? ""}
          required
          rows={10}
          placeholder={"Sen bir uzman yapay zekasın...\n\nKonu: {{KONU}}\nHedef: {{HEDEF}}"}
          className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring resize-y"
        />
      </div>

      {/* MDX explanation body */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Açıklama / İpuçları (MDX — isteğe bağlı)
        </label>
        <div
          data-color-mode={resolvedTheme === "dark" ? "dark" : "light"}
          suppressHydrationWarning
        >
          <MDEditor
            value={contentRef.current}
            onChange={(val) => { contentRef.current = val ?? ""; }}
            height={300}
            preview="live"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isPending ? "Kaydediliyor..." : submitLabel}
        </button>
        <a
          href="/admin/prompts"
          className="px-5 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          İptal
        </a>
      </div>
    </form>
  );
}
