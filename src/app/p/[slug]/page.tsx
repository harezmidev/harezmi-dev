import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Twitter } from "lucide-react";
import { getAllProjects, getProjectBySlug, getSimilarProjects } from "@/lib/content";
import { MDXContent } from "@/components/mdx/MDXContent";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { TagChip } from "@/components/projects/TagChip";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SchemaOrg } from "@/components/seo/SchemaOrg";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harezmi.dev";
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(project.title)}&desc=${encodeURIComponent(project.description)}&type=project`;

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const similar = getSimilarProjects(project, 3);
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://harezmi.dev";

  return (
    <>
      <SchemaOrg
        type="SoftwareApplication"
        name={project.title}
        description={project.description}
        url={project.demoUrl ?? `${SITE_URL}/p/${project.slug}`}
        datePublished={project.date}
        keywords={[...project.tags, ...project.stack]}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        {/* Back */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Tüm Projeler
        </Link>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <StatusBadge status={project.status} />
            <span className="text-sm text-muted-foreground">
              {formatDate(project.date)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            {project.title}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <TagChip key={tag} tag={tag} />
            ))}
          </div>

          {/* Stack */}
          {project.stack.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-sm text-muted-foreground self-center">
                Stack:
              </span>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2 py-1 rounded-md bg-muted text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            {project.demoUrl && (
              <Button asChild>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Canlı Demo
                </a>
              </Button>
            )}
            {project.repoUrl && (
              <Button variant="outline" asChild>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4 mr-2" />
                  Kaynak Kod
                </a>
              </Button>
            )}
            {project.xThreadUrl && (
              <Button variant="ghost" asChild>
                <a
                  href={project.xThreadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter className="h-4 w-4 mr-2" />
                  X Thread
                </a>
              </Button>
            )}
          </div>
        </header>

        <Separator className="mb-8" />

        {/* MDX Content */}
        {project.content && <MDXContent source={project.content} />}

        {/* Similar projects */}
        {similar.length > 0 && (
          <div className="mt-16">
            <Separator className="mb-8" />
            <h2 className="text-xl font-semibold mb-6">Benzer Projeler</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {similar.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
