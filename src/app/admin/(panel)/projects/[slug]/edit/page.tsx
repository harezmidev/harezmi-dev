import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { readProject } from "@/lib/admin-content";
import ProjectForm from "@/components/admin/ProjectForm";
import { updateProject } from "@/app/admin/(panel)/projects/actions";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditProjectPage({ params }: Props) {
  await requireAdmin();
  const { slug } = await params;

  let data;
  try {
    data = readProject(slug);
  } catch {
    notFound();
  }

  async function handleUpdate(formData: FormData) {
    "use server";
    await updateProject(slug, formData);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Proje Düzenle</h1>
        <p className="text-sm text-muted-foreground mt-1">{slug}</p>
      </div>
      <ProjectForm
        slug={slug}
        initialFrontmatter={data.frontmatter}
        initialContent={data.content}
        action={handleUpdate}
        submitLabel="Değişiklikleri Kaydet"
      />
    </div>
  );
}
