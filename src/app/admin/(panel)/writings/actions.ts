"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import {
  writeWriting,
  deleteWriting,
  readWriting,
  slugify,
  writingExists,
  type WritingFrontmatter,
} from "@/lib/admin-content";

export async function createWriting(formData: FormData) {
  await requireAdmin();

  const title = formData.get("title") as string;
  const slug = slugify(formData.get("slug") as string || title);

  if (writingExists(slug)) {
    throw new Error(`'${slug}' slug zaten mevcut`);
  }

  const frontmatter: WritingFrontmatter = {
    title,
    description: formData.get("description") as string,
    date: (formData.get("date") as string) || new Date().toISOString().split("T")[0],
    tags: ((formData.get("tags") as string) || "").split(",").map((t) => t.trim()).filter(Boolean),
  };

  const content = formData.get("content") as string;
  writeWriting(slug, frontmatter, content);

  revalidatePath("/writing");
  revalidatePath("/");
  revalidatePath(`/writing/${slug}`);
  redirect("/admin/writings");
}

export async function updateWriting(slug: string, formData: FormData) {
  await requireAdmin();

  const frontmatter: WritingFrontmatter = {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    date: formData.get("date") as string,
    tags: ((formData.get("tags") as string) || "").split(",").map((t) => t.trim()).filter(Boolean),
  };

  const content = formData.get("content") as string;
  writeWriting(slug, frontmatter, content);

  revalidatePath("/writing");
  revalidatePath("/");
  revalidatePath(`/writing/${slug}`);
  redirect("/admin/writings");
}

export async function deleteWritingAction(slug: string) {
  await requireAdmin();
  deleteWriting(slug);
  revalidatePath("/writing");
  revalidatePath("/");
  redirect("/admin/writings");
}

export async function getWritingForEdit(slug: string) {
  await requireAdmin();
  return readWriting(slug);
}
