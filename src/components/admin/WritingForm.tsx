"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useTransition, useRef } from "react";
import type { WritingFrontmatter } from "@/lib/admin-content";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

interface Props {
  slug?: string;
  initialFrontmatter?: Partial<WritingFrontmatter>;
  initialContent?: string;
  action: (formData: FormData) => Promise<void>;
  submitLabel?: string;
}

export default function WritingForm({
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
          <label className="block text-sm font-medium mb-1">Tarih *</label>
          <input
            type="date"
            name="date"
            defaultValue={fm.date ?? new Date().toISOString().split("T")[0]}
            required
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Etiketler (virgülle)</label>
          <input
            type="text"
            name="tags"
            defaultValue={fm.tags?.join(", ") ?? ""}
            placeholder="AI, Product, Web Dev"
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">İçerik (MDX)</label>
        <div data-color-mode={resolvedTheme === "dark" ? "dark" : "light"} suppressHydrationWarning>
          <MDEditor
            value={contentRef.current}
            onChange={(val) => { contentRef.current = val ?? ""; }}
            height={500}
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
          href="/admin/writings"
          className="px-5 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          İptal
        </a>
      </div>
    </form>
  );
}
