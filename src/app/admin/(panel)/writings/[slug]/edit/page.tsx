import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/session";
import { readWriting } from "@/lib/admin-content";
import WritingForm from "@/components/admin/WritingForm";
import { updateWriting } from "@/app/admin/(panel)/writings/actions";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function EditWritingPage({ params }: Props) {
  await requireAdmin();
  const { slug } = await params;

  let data;
  try {
    data = readWriting(slug);
  } catch {
    notFound();
  }

  async function handleUpdate(formData: FormData) {
    "use server";
    await updateWriting(slug, formData);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Yazı Düzenle</h1>
        <p className="text-sm text-muted-foreground mt-1">{slug}</p>
      </div>
      <WritingForm
        slug={slug}
        initialFrontmatter={data.frontmatter}
        initialContent={data.content}
        action={handleUpdate}
        submitLabel="Değişiklikleri Kaydet"
      />
    </div>
  );
}
