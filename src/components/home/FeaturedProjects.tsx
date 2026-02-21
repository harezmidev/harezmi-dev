import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Project } from "@/types/content";

interface Props {
  projects: Project[];
}

export function FeaturedProjects({ projects }: Props) {
  if (projects.length === 0) return null;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Öne Çıkan Projeler
            </h2>
            <p className="text-muted-foreground mt-1">
              Aktif olarak geliştirdiğim ve gurur duyduğum çalışmalar
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Tümünü gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-6 sm:hidden text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Tüm projeleri gör
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
