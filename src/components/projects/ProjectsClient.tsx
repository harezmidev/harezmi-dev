"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "./ProjectCard";
import { TagChip } from "./TagChip";
import type { Project, ProjectStatus } from "@/types/content";

type SortOption = "date" | "title" | "status";

const STATUS_ORDER: Record<ProjectStatus, number> = {
  Shipped: 0,
  Beta: 1,
  WIP: 2,
  Idea: 3,
  Archived: 4,
};

interface Props {
  projects: Project[];
}

export function ProjectsClient({ projects }: Props) {
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>("date");

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [projects]);

  const filtered = useMemo(() => {
    let result = [...projects];

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.stack.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (selectedTags.length > 0) {
      result = result.filter((p) =>
        selectedTags.every((t) => p.tags.includes(t))
      );
    }

    result.sort((a, b) => {
      if (sort === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sort === "title") {
        return a.title.localeCompare(b.title, "tr");
      }
      if (sort === "status") {
        return STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
      }
      return 0;
    });

    return result;
  }, [projects, query, selectedTags, sort]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  function clearFilters() {
    setQuery("");
    setSelectedTags([]);
    setSort("date");
  }

  const hasFilters = query || selectedTags.length > 0 || sort !== "date";

  return (
    <div className="space-y-6">
      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Proje, teknoloji veya etiket ara..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          {(["date", "title", "status"] as SortOption[]).map((s) => (
            <Button
              key={s}
              variant={sort === s ? "default" : "outline"}
              size="sm"
              onClick={() => setSort(s)}
              className="text-xs"
            >
              {s === "date" ? "Tarih" : s === "title" ? "İsim" : "Durum"}
            </Button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 items-center">
        {allTags.map((tag) => (
          <TagChip
            key={tag}
            tag={tag}
            onClick={() => toggleTag(tag)}
            active={selectedTags.includes(tag)}
          />
        ))}
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-6 text-xs text-muted-foreground"
          >
            <X className="h-3 w-3 mr-1" />
            Temizle
          </Button>
        )}
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        {filtered.length === projects.length
          ? `${projects.length} proje`
          : `${filtered.length} / ${projects.length} proje gösteriliyor`}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-lg font-medium">Proje bulunamadı</p>
          <p className="text-sm mt-1">Farklı arama terimleri veya filtreler deneyin.</p>
        </div>
      )}
    </div>
  );
}
