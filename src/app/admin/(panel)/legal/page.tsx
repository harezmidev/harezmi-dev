import { requireAdmin } from "@/lib/session";
import { Shield } from "lucide-react";

const LEGAL_PAGES = [
  { slug: "privacy", label: "Gizlilik Politikası", path: "/privacy" },
  { slug: "kvkk", label: "KVKK Aydınlatma Metni", path: "/kvkk" },
  { slug: "terms", label: "Kullanım Şartları", path: "/terms" },
  { slug: "cookies", label: "Çerez Politikası", path: "/cookies" },
  { slug: "disclaimer", label: "Yasal Uyarı", path: "/disclaimer" },
];

export default async function AdminLegalPage() {
  await requireAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Yasal Sayfalar</h1>
        <p className="text-sm text-muted-foreground mt-1">MDX editörü ile düzenle</p>
      </div>

      <div className="grid gap-3">
        {LEGAL_PAGES.map(({ slug, label, path }) => (
          <div
            key={slug}
            className="flex items-center justify-between p-4 border border-border rounded-xl bg-card"
          >
            <div className="flex items-center gap-3">
              <Shield size={16} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">{path}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={path}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md text-xs bg-secondary text-secondary-foreground hover:opacity-80 transition-opacity"
              >
                Görüntüle ↗
              </a>
              <a
                href={`/admin/legal/${slug}`}
                className="px-3 py-1.5 rounded-md text-xs bg-primary text-primary-foreground hover:opacity-80 transition-opacity"
              >
                Düzenle
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
