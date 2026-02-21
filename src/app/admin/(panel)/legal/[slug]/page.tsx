import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { readLegalPage } from "@/lib/admin-content";
import LegalForm from "@/components/admin/LegalForm";

const LEGAL_LABELS: Record<string, string> = {
  privacy: "Gizlilik Politikası",
  kvkk: "KVKK Aydınlatma Metni",
  terms: "Kullanım Şartları",
  cookies: "Çerez Politikası",
  disclaimer: "Yasal Uyarı",
};

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditLegalPage({ params }: Props) {
  await requireAdmin();
  const { slug } = await params;

  if (!LEGAL_LABELS[slug]) notFound();

  const content = readLegalPage(slug);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{LEGAL_LABELS[slug]}</h1>
        <p className="text-sm text-muted-foreground mt-1">/{slug}</p>
      </div>
      <LegalForm slug={slug} initialContent={content} title={LEGAL_LABELS[slug]} />
    </div>
  );
}
