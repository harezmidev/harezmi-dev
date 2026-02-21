import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import PromptForm from "@/components/admin/PromptForm";
import { getPromptForEdit, updatePrompt } from "@/app/admin/(panel)/prompts/actions";

export default async function EditPromptPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await requireAdmin();
  const { slug } = await params;

  let data: Awaited<ReturnType<typeof getPromptForEdit>>;
  try {
    data = await getPromptForEdit(slug);
  } catch {
    notFound();
  }

  async function handleUpdate(fd: FormData) {
    "use server";
    await updatePrompt(slug, fd);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Promptu Düzenle</h1>
        <p className="text-sm text-muted-foreground mt-1 font-mono">{slug}</p>
      </div>
      <PromptForm
        slug={slug}
        initialFrontmatter={data.frontmatter}
        initialContent={data.content}
        action={handleUpdate}
        submitLabel="Kaydet"
      />
    </div>
  );
}
