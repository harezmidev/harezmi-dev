import type { Metadata } from "next";
import { getLabsProjects } from "@/lib/content";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FlaskConical } from "lucide-react";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Fikir aşamasında ve geliştirme sürecindeki deneysel projeler. Henüz tam anlamıyla bitmiş sayılmayan, ama ilerleme kaydeden çalışmalar.",
};

export default function LabsPage() {
  const projects = getLabsProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <FlaskConical className="h-7 w-7 text-primary" />
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Labs</h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Deneysel projeler ve fikirler. Fikir aşamasından WIP'e kadar olan
          çalışmalar — bazıları ürüne dönüşecek, bazıları öğrenme egzersizi
          olarak kalacak.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <FlaskConical className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-medium">Henüz labs projesi yok</p>
          <p className="text-sm mt-1">Yakında yeni deneyler başlayacak.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
