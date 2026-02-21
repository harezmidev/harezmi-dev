import { requireAdmin } from "@/lib/session";
import { getAllWritings } from "@/lib/content";
import AdminWritingActions from "@/components/admin/AdminWritingActions";
import { Plus } from "lucide-react";

export default async function AdminWritingsPage() {
  await requireAdmin();
  const writings = getAllWritings();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Yazılar</h1>
          <p className="text-sm text-muted-foreground mt-1">{writings.length} yazı</p>
        </div>
        <a
          href="/admin/writings/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Yazı
        </a>
      </div>

      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Başlık</th>
              <th className="text-left px-4 py-3 font-medium">Tarih</th>
              <th className="text-left px-4 py-3 font-medium">Okuma Süresi</th>
              <th className="text-left px-4 py-3 font-medium">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {writings.map((writing, i) => (
              <tr
                key={writing.slug}
                className={i < writings.length - 1 ? "border-b border-border" : ""}
              >
                <td className="px-4 py-3 font-medium">
                  <div>{writing.title}</div>
                  <div className="text-xs text-muted-foreground">{writing.slug}</div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{writing.date}</td>
                <td className="px-4 py-3 text-muted-foreground">{writing.readingTime}</td>
                <td className="px-4 py-3">
                  <AdminWritingActions slug={writing.slug} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {writings.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            Henüz yazı yok.
          </div>
        )}
      </div>
    </div>
  );
}
