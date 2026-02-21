import { requireAdmin } from "@/lib/session";
import { getAllProjects, getAllWritings, getAllPrompts } from "@/lib/content";
import { FolderKanban, BookOpen, Shield, Sparkles, Plus } from "lucide-react";

export default async function AdminDashboard() {
  await requireAdmin();

  const projects = getAllProjects();
  const writings = getAllWritings();
  const prompts = getAllPrompts();

  const featuredCount = projects.filter((p) => p.featured).length;
  const shippedCount = projects.filter((p) => p.status === "Shipped").length;

  const stats = [
    {
      label: "Toplam Proje",
      value: projects.length,
      sub: `${featuredCount} öne çıkan, ${shippedCount} yayınlandı`,
      icon: FolderKanban,
      href: "/admin/projects",
    },
    {
      label: "Toplam Yazı",
      value: writings.length,
      sub: writings[0] ? `Son: ${writings[0].title}` : "Henüz yazı yok",
      icon: BookOpen,
      href: "/admin/writings",
    },
    {
      label: "Promptlar",
      value: prompts.length,
      sub: `${prompts.filter((p) => p.featured).length} öne çıkan`,
      icon: Sparkles,
      href: "/admin/prompts",
    },
    {
      label: "Yasal Sayfa",
      value: 5,
      sub: "MDX editörü ile düzenle",
      icon: Shield,
      href: "/admin/legal",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">harezmi.dev içerik yönetimi</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, href }) => (
          <a
            key={label}
            href={href}
            className="block p-5 border border-border rounded-xl bg-card hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-muted-foreground">{label}</span>
              <Icon size={16} className="text-muted-foreground" />
            </div>
            <div className="text-3xl font-bold">{value}</div>
            <div className="text-xs text-muted-foreground mt-1">{sub}</div>
          </a>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-5 border border-border rounded-xl bg-card space-y-3">
          <h2 className="text-sm font-semibold">Hızlı Erişim</h2>
          <div className="space-y-2">
            {[
              { href: "/admin/projects/new", label: "Yeni Proje Oluştur" },
              { href: "/admin/writings/new", label: "Yeni Yazı Oluştur" },
              { href: "/admin/prompts/new", label: "Yeni Prompt Oluştur" },
              { href: "/admin/legal", label: "Yasal Sayfaları Düzenle" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Plus size={14} />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="p-5 border border-border rounded-xl bg-card space-y-3">
          <h2 className="text-sm font-semibold">Son Projeler</h2>
          <div className="space-y-2">
            {projects.slice(0, 4).map((p) => (
              <a
                key={p.slug}
                href={`/admin/projects/${p.slug}/edit`}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-muted-foreground hover:text-foreground transition-colors truncate">
                  {p.title}
                </span>
                <span className="text-xs text-muted-foreground ml-2 shrink-0">{p.status}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
