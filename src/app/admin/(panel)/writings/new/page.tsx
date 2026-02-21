import { requireAdmin } from "@/lib/session";
import WritingForm from "@/components/admin/WritingForm";
import { createWriting } from "@/app/admin/(panel)/writings/actions";

export default async function NewWritingPage() {
  await requireAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Yeni Yazı</h1>
        <p className="text-sm text-muted-foreground mt-1">Yeni bir yazı oluştur</p>
      </div>
      <WritingForm action={createWriting} submitLabel="Yazı Oluştur" />
    </div>
  );
}
