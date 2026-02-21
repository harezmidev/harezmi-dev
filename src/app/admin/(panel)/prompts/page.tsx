import { requireAdmin } from "@/lib/session";
import { getAllPrompts } from "@/lib/content";
import AdminPromptActions from "@/components/admin/AdminPromptActions";
import { Plus } from "lucide-react";

export default async function AdminPromptsPage() {
  await requireAdmin();
  const prompts = getAllPrompts();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Promptlar</h1>
          <p className="text-sm text-muted-foreground mt-1">{prompts.length} prompt</p>
        </div>
        <a
          href="/admin/prompts/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Prompt
        </a>
      </div>

      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Başlık</th>
              <th className="text-left px-4 py-3 font-medium">Model</th>
              <th className="text-left px-4 py-3 font-medium">Kategori</th>
              <th className="text-left px-4 py-3 font-medium">Öne Çıkan</th>
              <th className="text-left px-4 py-3 font-medium">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {prompts.map((prompt, i) => (
              <tr
                key={prompt.slug}
                className={i < prompts.length - 1 ? "border-b border-border" : ""}
              >
                <td className="px-4 py-3 font-medium">
                  <div>{prompt.title}</div>
                  <div className="text-xs text-muted-foreground">{prompt.slug}</div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-accent text-accent-foreground">
                    {prompt.model}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{prompt.category}</td>
                <td className="px-4 py-3">
                  {prompt.featured ? (
                    <span className="text-primary text-xs font-medium">✓ Evet</span>
                  ) : (
                    <span className="text-muted-foreground text-xs">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <AdminPromptActions slug={prompt.slug} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {prompts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            Henüz prompt yok.
          </div>
        )}
      </div>
    </div>
  );
}
