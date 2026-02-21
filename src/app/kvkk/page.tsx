import type { Metadata } from "next";
import { getLegalPage } from "@/lib/content";
import { MDXContent } from "@/components/mdx/MDXContent";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "6698 sayılı KVKK kapsamında aydınlatma metni",
  robots: { index: false },
};

export default function KVKKPage() {
  const content = getLegalPage("kvkk");

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        KVKK Aydınlatma Metni
      </h1>
      <p className="text-sm text-muted-foreground mb-8">
        6698 Sayılı Kişisel Verilerin Korunması Kanunu Kapsamında
      </p>

      {content ? (
        <MDXContent source={content} />
      ) : (
        <p className="text-muted-foreground text-sm">İçerik bulunamadı.</p>
      )}
    </div>
  );
}
