import { requireAdmin } from "@/lib/session";
import ProjectForm from "@/components/admin/ProjectForm";
import { createProject } from "@/app/admin/(panel)/projects/actions";

export default async function NewProjectPage() {
  await requireAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Yeni Proje</h1>
        <p className="text-sm text-muted-foreground mt-1">Yeni bir proje oluştur</p>
      </div>
      <ProjectForm action={createProject} submitLabel="Proje Oluştur" />
    </div>
  );
}
