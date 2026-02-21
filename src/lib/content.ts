import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Project, Writing, Prompt } from "@/types/content";

const PROJECTS_DIR = path.join(process.cwd(), "content/projects");
const WRITINGS_DIR = path.join(process.cwd(), "content/writing");
const LEGAL_DIR = path.join(process.cwd(), "content/legal");
const PROMPTS_DIR = path.join(process.cwd(), "content/prompts");

function readMDXFile(dir: string, slug: string) {
  const filePath = path.join(dir, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { data, content };
}

function getSlugs(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

// ─────────────────────────── Projects ───────────────────────────

export function getAllProjects(): Project[] {
  const slugs = getSlugs(PROJECTS_DIR);
  const projects = slugs.map((slug) => {
    const { data } = readMDXFile(PROJECTS_DIR, slug);
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      status: data.status ?? "WIP",
      tags: data.tags ?? [],
      stack: data.stack ?? [],
      demoUrl: data.demoUrl,
      repoUrl: data.repoUrl,
      xThreadUrl: data.xThreadUrl,
      featured: data.featured ?? false,
      date: data.date ?? "2025-01-01",
    } satisfies Project;
  });

  return projects.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getProjectBySlug(slug: string): Project | null {
  try {
    const { data, content } = readMDXFile(PROJECTS_DIR, slug);
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      status: data.status ?? "WIP",
      tags: data.tags ?? [],
      stack: data.stack ?? [],
      demoUrl: data.demoUrl,
      repoUrl: data.repoUrl,
      xThreadUrl: data.xThreadUrl,
      featured: data.featured ?? false,
      date: data.date ?? "2025-01-01",
      content,
    } satisfies Project;
  } catch {
    return null;
  }
}

export function getFeaturedProjects(max = 6): Project[] {
  return getAllProjects()
    .filter((p) => p.featured)
    .slice(0, max);
}

export function getLabsProjects(): Project[] {
  return getAllProjects().filter((p) =>
    ["Idea", "WIP"].includes(p.status)
  );
}

export function getSimilarProjects(current: Project, max = 3): Project[] {
  const all = getAllProjects().filter((p) => p.slug !== current.slug);
  const scored = all.map((p) => {
    const sharedTags = p.tags.filter((t) => current.tags.includes(t)).length;
    const sharedStack = p.stack.filter((s) => current.stack.includes(s)).length;
    return { project: p, score: sharedTags + sharedStack };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((s) => s.project);
}

// ─────────────────────────── Writings ───────────────────────────

export function getAllWritings(): Writing[] {
  const slugs = getSlugs(WRITINGS_DIR);
  const writings = slugs.map((slug) => {
    const { data, content } = readMDXFile(WRITINGS_DIR, slug);
    const rt = readingTime(content);
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      date: data.date ?? "2025-01-01",
      tags: data.tags ?? [],
      readingTime: rt.text,
    } satisfies Writing;
  });

  return writings.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getWritingBySlug(slug: string): Writing | null {
  try {
    const { data, content } = readMDXFile(WRITINGS_DIR, slug);
    const rt = readingTime(content);
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      date: data.date ?? "2025-01-01",
      tags: data.tags ?? [],
      content,
      readingTime: rt.text,
    } satisfies Writing;
  } catch {
    return null;
  }
}

// ─────────────────────────── Prompts ───────────────────────────

export function getAllPrompts(): Prompt[] {
  const slugs = getSlugs(PROMPTS_DIR);
  const prompts = slugs.map((slug) => {
    const { data } = readMDXFile(PROMPTS_DIR, slug);
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      model: data.model ?? "Herhangi",
      category: data.category ?? "Genel",
      tags: data.tags ?? [],
      featured: data.featured ?? false,
      date: data.date ?? "2026-01-01",
      promptText: data.promptText ?? "",
    } satisfies Prompt;
  });

  return prompts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPromptBySlug(slug: string): Prompt | null {
  try {
    const { data, content } = readMDXFile(PROMPTS_DIR, slug);
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      model: data.model ?? "Herhangi",
      category: data.category ?? "Genel",
      tags: data.tags ?? [],
      featured: data.featured ?? false,
      date: data.date ?? "2026-01-01",
      promptText: data.promptText ?? "",
      content,
    } satisfies Prompt;
  } catch {
    return null;
  }
}

export function getFeaturedPrompts(max = 3): Prompt[] {
  return getAllPrompts()
    .filter((p) => p.featured)
    .slice(0, max);
}

// ─────────────────────────── Legal Pages ───────────────────────────

export function getLegalPage(slug: string): string | null {
  try {
    const filePath = path.join(LEGAL_DIR, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    return matter(raw).content;
  } catch {
    return null;
  }
}
