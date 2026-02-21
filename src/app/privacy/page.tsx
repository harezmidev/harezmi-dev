import type { Metadata } from "next";
import { getLegalPage } from "@/lib/content";
import { MDXContent } from "@/components/mdx/MDXContent";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "harezmi.dev gizlilik politikası",
  robots: { index: false },
};

export default function PrivacyPage() {
  const content = getLegalPage("privacy");

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Gizlilik Politikası
      </h1>
      <p className="text-sm text-muted-foreground mb-8">Son güncelleme: Ocak 2025</p>

      {content ? (
        <MDXContent source={content} />
      ) : (
        <p className="text-muted-foreground text-sm">İçerik bulunamadı.</p>
      )}
    </div>
  );
}
