import "@uiw/react-md-editor/markdown-editor.css";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/session";
import AdminSidebar from "@/components/admin/AdminSidebar";
import type { ReactNode } from "react";

export const metadata = {
  title: "Admin — harezmi.dev",
  robots: { index: false, follow: false },
};

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const session = await getAdminSession();
  if (!session.admin?.authenticated) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
