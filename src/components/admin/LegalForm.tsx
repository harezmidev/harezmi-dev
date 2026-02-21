"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useTransition, useRef, useState } from "react";
import { saveLegalPage } from "@/app/admin/(panel)/legal/actions";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

interface Props {
  slug: string;
  initialContent: string;
  title: string;
}

export default function LegalForm({ slug, initialContent, title }: Props) {
  const { resolvedTheme } = useTheme();
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const contentRef = useRef(initialContent);

  function handleSave() {
    startTransition(async () => {
      await saveLegalPage(slug, contentRef.current);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  }

  return (
    <div className="space-y-4">
      <div data-color-mode={resolvedTheme === "dark" ? "dark" : "light"} suppressHydrationWarning>
        <MDEditor
          value={contentRef.current}
          onChange={(val) => {
            contentRef.current = val ?? "";
            setSaved(false);
          }}
          height={600}
          preview="live"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={isPending}
          className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isPending ? "Kaydediliyor..." : "Kaydet"}
        </button>
        {saved && (
          <span className="text-sm text-green-600 dark:text-green-400">Kaydedildi!</span>
        )}
        <a
          href="/admin/legal"
          className="px-5 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Geri Dön
        </a>
        <a
          href={`/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Sayfayı Aç ↗
        </a>
      </div>
    </div>
  );
}
