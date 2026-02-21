import { requireAdmin } from "@/lib/session";
import { getAllProjects } from "@/lib/content";
import AdminProjectActions from "@/components/admin/AdminProjectActions";
import { Plus } from "lucide-react";

export default async function AdminProjectsPage() {
  await requireAdmin();
  const projects = getAllProjects();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Projeler</h1>
          <p className="text-sm text-muted-foreground mt-1">{projects.length} proje</p>
        </div>
        <a
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Proje
        </a>
      </div>

      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Başlık</th>
              <th className="text-left px-4 py-3 font-medium">Durum</th>
              <th className="text-left px-4 py-3 font-medium">Tarih</th>
              <th className="text-left px-4 py-3 font-medium">Öne Çıkan</th>
              <th className="text-left px-4 py-3 font-medium">İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, i) => (
              <tr
                key={project.slug}
                className={i < projects.length - 1 ? "border-b border-border" : ""}
              >
                <td className="px-4 py-3 font-medium">
                  <div>{project.title}</div>
                  <div className="text-xs text-muted-foreground">{project.slug}</div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex px-2 py-0.5 rounded-full text-xs bg-accent text-accent-foreground">
                    {project.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{project.date}</td>
                <td className="px-4 py-3">
                  {project.featured ? (
                    <span className="text-primary text-xs font-medium">✓ Evet</span>
                  ) : (
                    <span className="text-muted-foreground text-xs">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <AdminProjectActions slug={project.slug} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {projects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            Henüz proje yok.
          </div>
        )}
      </div>
    </div>
  );
}
