"use client";

import { useTransition, useState } from "react";
import { deleteProjectAction } from "@/app/admin/(panel)/projects/actions";
import { Trash2, Pencil } from "lucide-react";

export default function AdminProjectActions({ slug }: { slug: string }) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      await deleteProjectAction(slug);
    });
  }

  return (
    <div className="flex items-center gap-2">
      <a
        href={`/admin/projects/${slug}/edit`}
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs bg-secondary text-secondary-foreground hover:opacity-80 transition-opacity"
      >
        <Pencil size={12} />
        Düzenle
      </a>

      {!confirming ? (
        <button
          onClick={() => setConfirming(true)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
        >
          <Trash2 size={12} />
          Sil
        </button>
      ) : (
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground">Emin misin?</span>
          <button
            onClick={handleDelete}
            disabled={isPending}
            className="px-2 py-1 rounded text-xs bg-destructive text-white hover:opacity-90 disabled:opacity-50"
          >
            {isPending ? "..." : "Evet, Sil"}
          </button>
          <button
            onClick={() => setConfirming(false)}
            className="px-2 py-1 rounded text-xs bg-secondary text-secondary-foreground hover:opacity-80"
          >
            İptal
          </button>
        </div>
      )}
    </div>
  );
}
