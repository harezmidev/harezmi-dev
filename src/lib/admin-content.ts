import fs from "fs";
import path from "path";
import matter from "gray-matter";

const PROJECTS_DIR = path.join(process.cwd(), "content/projects");
const WRITINGS_DIR = path.join(process.cwd(), "content/writing");
const LEGAL_DIR = path.join(process.cwd(), "content/legal");
const PROMPTS_DIR = path.join(process.cwd(), "content/prompts");

// ─── Slugify ────────────────────────────────────────────────────────────────

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[ğ]/g, "g")
    .replace(/[ü]/g, "u")
    .replace(/[ş]/g, "s")
    .replace(/[ı]/g, "i")
    .replace(/[ö]/g, "o")
    .replace(/[ç]/g, "c")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

// ─── Projects ────────────────────────────────────────────────────────────────

export interface ProjectFrontmatter {
  title: string;
  description: string;
  status: string;
  tags: string[];
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  xThreadUrl?: string;
  featured: boolean;
  date: string;
}

export function readProject(slug: string): { frontmatter: ProjectFrontmatter; content: string } {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as ProjectFrontmatter, content };
}

export function writeProject(slug: string, frontmatter: ProjectFrontmatter, content: string) {
  if (!fs.existsSync(PROJECTS_DIR)) {
    fs.mkdirSync(PROJECTS_DIR, { recursive: true });
  }
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  fs.writeFileSync(filePath, matter.stringify(content, frontmatter), "utf-8");
}

export function deleteProject(slug: string) {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

export function projectExists(slug: string): boolean {
  return fs.existsSync(path.join(PROJECTS_DIR, `${slug}.mdx`));
}

// ─── Writings ────────────────────────────────────────────────────────────────

export interface WritingFrontmatter {
  title: string;
  description: string;
  date: string;
  tags: string[];
}

export function readWriting(slug: string): { frontmatter: WritingFrontmatter; content: string } {
  const filePath = path.join(WRITINGS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as WritingFrontmatter, content };
}

export function writeWriting(slug: string, frontmatter: WritingFrontmatter, content: string) {
  if (!fs.existsSync(WRITINGS_DIR)) {
    fs.mkdirSync(WRITINGS_DIR, { recursive: true });
  }
  const filePath = path.join(WRITINGS_DIR, `${slug}.mdx`);
  fs.writeFileSync(filePath, matter.stringify(content, frontmatter), "utf-8");
}

export function deleteWriting(slug: string) {
  const filePath = path.join(WRITINGS_DIR, `${slug}.mdx`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

export function writingExists(slug: string): boolean {
  return fs.existsSync(path.join(WRITINGS_DIR, `${slug}.mdx`));
}

// ─── Prompts ──────────────────────────────────────────────────────────────────

export interface PromptFrontmatter {
  title: string;
  description: string;
  model: string;
  category: string;
  tags: string[];
  featured: boolean;
  date: string;
  promptText: string;
}

export function readPrompt(slug: string): { frontmatter: PromptFrontmatter; content: string } {
  const filePath = path.join(PROMPTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { frontmatter: data as PromptFrontmatter, content };
}

export function writePrompt(slug: string, frontmatter: PromptFrontmatter, content: string) {
  if (!fs.existsSync(PROMPTS_DIR)) {
    fs.mkdirSync(PROMPTS_DIR, { recursive: true });
  }
  const filePath = path.join(PROMPTS_DIR, `${slug}.mdx`);
  fs.writeFileSync(filePath, matter.stringify(content, frontmatter), "utf-8");
}

export function deletePrompt(slug: string) {
  const filePath = path.join(PROMPTS_DIR, `${slug}.mdx`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}

export function promptExists(slug: string): boolean {
  return fs.existsSync(path.join(PROMPTS_DIR, `${slug}.mdx`));
}

// ─── Legal Pages ─────────────────────────────────────────────────────────────

export function readLegalPage(slug: string): string {
  const filePath = path.join(LEGAL_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return "";
  const raw = fs.readFileSync(filePath, "utf-8");
  return matter(raw).content;
}

export function writeLegalPage(slug: string, content: string) {
  if (!fs.existsSync(LEGAL_DIR)) {
    fs.mkdirSync(LEGAL_DIR, { recursive: true });
  }
  const filePath = path.join(LEGAL_DIR, `${slug}.mdx`);
  fs.writeFileSync(filePath, content.trim(), "utf-8");
}
