"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import {
  slugify,
  readPrompt,
  writePrompt,
  deletePrompt,
  promptExists,
  type PromptFrontmatter,
} from "@/lib/admin-content";

function buildFrontmatter(fd: FormData): PromptFrontmatter {
  return {
    title: (fd.get("title") as string).trim(),
    description: (fd.get("description") as string).trim(),
    model: (fd.get("model") as string) || "GPT-4o",
    category: (fd.get("category") as string) || "Genel",
    tags: (fd.get("tags") as string)
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    featured: fd.get("featured") === "true",
    date: (fd.get("date") as string) || new Date().toISOString().split("T")[0],
    promptText: (fd.get("promptText") as string).trim(),
  };
}

export async function createPrompt(fd: FormData) {
  await requireAdmin();

  const title = (fd.get("title") as string).trim();
  const rawSlug = (fd.get("slug") as string).trim();
  const slug = rawSlug || slugify(title);

  if (promptExists(slug)) {
    throw new Error(`"${slug}" slug'ı zaten mevcut.`);
  }

  const frontmatter = buildFrontmatter(fd);
  const content = (fd.get("content") as string) || "";

  writePrompt(slug, frontmatter, content);

  revalidatePath("/prompts");
  revalidatePath("/");
  redirect("/admin/prompts");
}

export async function updatePrompt(slug: string, fd: FormData) {
  await requireAdmin();

  const frontmatter = buildFrontmatter(fd);
  const content = (fd.get("content") as string) || "";

  writePrompt(slug, frontmatter, content);

  revalidatePath("/prompts");
  revalidatePath(`/prompts/${slug}`);
  revalidatePath("/");
  redirect("/admin/prompts");
}

export async function deletePromptAction(slug: string) {
  await requireAdmin();
  deletePrompt(slug);
  revalidatePath("/prompts");
  revalidatePath("/");
}

export async function getPromptForEdit(slug: string) {
  await requireAdmin();
  return readPrompt(slug);
}
