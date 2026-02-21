"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import {
  writeProject,
  deleteProject,
  readProject,
  slugify,
  projectExists,
  type ProjectFrontmatter,
} from "@/lib/admin-content";

export async function createProject(formData: FormData) {
  await requireAdmin();

  const title = formData.get("title") as string;
  const slug = slugify(formData.get("slug") as string || title);

  if (projectExists(slug)) {
    throw new Error(`'${slug}' slug zaten mevcut`);
  }

  const frontmatter: ProjectFrontmatter = {
    title,
    description: formData.get("description") as string,
    status: formData.get("status") as string,
    tags: ((formData.get("tags") as string) || "").split(",").map((t) => t.trim()).filter(Boolean),
    stack: ((formData.get("stack") as string) || "").split(",").map((s) => s.trim()).filter(Boolean),
    demoUrl: (formData.get("demoUrl") as string) || undefined,
    repoUrl: (formData.get("repoUrl") as string) || undefined,
    xThreadUrl: (formData.get("xThreadUrl") as string) || undefined,
    featured: formData.get("featured") === "true",
    date: (formData.get("date") as string) || new Date().toISOString().split("T")[0],
  };

  const content = formData.get("content") as string;
  writeProject(slug, frontmatter, content);

  revalidatePath("/projects");
  revalidatePath("/");
  revalidatePath(`/p/${slug}`);
  redirect("/admin/projects");
}

export async function updateProject(slug: string, formData: FormData) {
  await requireAdmin();

  const frontmatter: ProjectFrontmatter = {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    status: formData.get("status") as string,
    tags: ((formData.get("tags") as string) || "").split(",").map((t) => t.trim()).filter(Boolean),
    stack: ((formData.get("stack") as string) || "").split(",").map((s) => s.trim()).filter(Boolean),
    demoUrl: (formData.get("demoUrl") as string) || undefined,
    repoUrl: (formData.get("repoUrl") as string) || undefined,
    xThreadUrl: (formData.get("xThreadUrl") as string) || undefined,
    featured: formData.get("featured") === "true",
    date: formData.get("date") as string,
  };

  const content = formData.get("content") as string;
  writeProject(slug, frontmatter, content);

  revalidatePath("/projects");
  revalidatePath("/");
  revalidatePath(`/p/${slug}`);
  redirect("/admin/projects");
}

export async function deleteProjectAction(slug: string) {
  await requireAdmin();
  deleteProject(slug);
  revalidatePath("/projects");
  revalidatePath("/");
  redirect("/admin/projects");
}

export async function getProjectForEdit(slug: string) {
  await requireAdmin();
  return readProject(slug);
}
