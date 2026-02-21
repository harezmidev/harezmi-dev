import Link from "next/link";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { TagChip } from "./TagChip";
import type { Project } from "@/types/content";
import { formatDateShort } from "@/lib/utils";

interface Props {
  project: Project;
}

export function ProjectCard({ project }: Props) {
  return (
    <Card className="group flex flex-col h-full hover:border-primary/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <Link
              href={`/p/${project.slug}`}
              className="text-base font-semibold leading-tight hover:text-primary transition-colors line-clamp-1 flex items-center gap-1"
            >
              {project.title}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </Link>
            <p className="text-xs text-muted-foreground mt-1">
              {formatDateShort(project.date)}
            </p>
          </div>
          <StatusBadge status={project.status} className="shrink-0" />
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-3">
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tags.slice(0, 3).map((tag) => (
              <TagChip key={tag} tag={tag} />
            ))}
            {project.tags.length > 3 && (
              <TagChip tag={`+${project.tags.length - 3}`} />
            )}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 gap-2">
        {project.demoUrl && (
          <Button variant="outline" size="sm" className="h-7 text-xs" asChild>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-3 w-3 mr-1" />
              Demo
            </a>
          </Button>
        )}
        {project.repoUrl && (
          <Button variant="ghost" size="sm" className="h-7 text-xs" asChild>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-3 w-3 mr-1" />
              Repo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
