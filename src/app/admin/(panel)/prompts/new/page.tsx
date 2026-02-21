import { requireAdmin } from "@/lib/session";
import PromptForm from "@/components/admin/PromptForm";
import { createPrompt } from "@/app/admin/(panel)/prompts/actions";

export default async function NewPromptPage() {
  await requireAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Yeni Prompt</h1>
        <p className="text-sm text-muted-foreground mt-1">Yeni bir prompt oluştur</p>
      </div>
      <PromptForm action={createPrompt} submitLabel="Prompt Oluştur" />
    </div>
  );
}
