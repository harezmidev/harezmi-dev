import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content";
import { ProjectsClient } from "@/components/projects/ProjectsClient";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Geliştirdiğim açık kaynak ve ticari projeler. Yapay zeka, fintech ve geliştirici araçları üzerine çalışmalar.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          Projeler
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Fikir aşamasından production'a tüm çalışmalarım. Kaynak kodların büyük
          çoğunluğu GitHub&apos;ta açık.
        </p>
      </div>

      <ProjectsClient projects={projects} />
    </div>
  );
}
