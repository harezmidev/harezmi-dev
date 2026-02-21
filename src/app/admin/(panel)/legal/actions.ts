"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/session";
import { writeLegalPage } from "@/lib/admin-content";

const LEGAL_ROUTES: Record<string, string> = {
  privacy: "/privacy",
  kvkk: "/kvkk",
  terms: "/terms",
  cookies: "/cookies",
  disclaimer: "/disclaimer",
};

export async function saveLegalPage(slug: string, content: string) {
  await requireAdmin();

  if (!LEGAL_ROUTES[slug]) {
    throw new Error(`Geçersiz yasal sayfa: ${slug}`);
  }

  writeLegalPage(slug, content);

  revalidatePath(LEGAL_ROUTES[slug]);
}
