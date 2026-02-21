"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useTransition, useRef } from "react";
import type { ProjectFrontmatter } from "@/lib/admin-content";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

interface Props {
  slug?: string;
  initialFrontmatter?: Partial<ProjectFrontmatter>;
  initialContent?: string;
  action: (formData: FormData) => Promise<void>;
  submitLabel?: string;
}

export default function ProjectForm({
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
        <Field label="Başlık *" name="title" defaultValue={fm.title} required />
        {!slug && (
          <Field label="Slug (otomatik)" name="slug" defaultValue="" placeholder="bos-birakabilirsiniz" />
        )}
        <Field label="Açıklama *" name="description" defaultValue={fm.description} required />
        <div>
          <label className="block text-sm font-medium mb-1">Durum *</label>
          <select
            name="status"
            defaultValue={fm.status ?? "WIP"}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {["Idea", "WIP", "Beta", "Shipped", "Archived"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <Field label="Etiketler (virgülle)" name="tags" defaultValue={fm.tags?.join(", ")} placeholder="AI, Finance, Analytics" />
        <Field label="Stack (virgülle)" name="stack" defaultValue={fm.stack?.join(", ")} placeholder="Next.js, Python, FastAPI" />
        <Field label="Demo URL" name="demoUrl" defaultValue={fm.demoUrl} type="url" />
        <Field label="Repo URL" name="repoUrl" defaultValue={fm.repoUrl} type="url" />
        <Field label="X Thread URL" name="xThreadUrl" defaultValue={fm.xThreadUrl} type="url" />
        <Field label="Tarih *" name="date" defaultValue={fm.date ?? new Date().toISOString().split("T")[0]} type="date" required />
        <div className="flex items-center gap-2 pt-5">
          <input
            type="checkbox"
            id="featured"
            name="featured"
            value="true"
            defaultChecked={fm.featured}
            className="w-4 h-4 rounded border-border accent-primary"
          />
          <label htmlFor="featured" className="text-sm">Öne çıkan proje</label>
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
          href="/admin/projects"
          className="px-5 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          İptal
        </a>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
