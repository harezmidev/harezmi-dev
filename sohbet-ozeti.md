# Sohbet Özeti — harezmi.dev Admin Panel

**Tarih:** 21 Şubat 2026

---

## 1. Sohbetin Ana Konusu

harezmi.dev portföy sitesine **tam kapsamlı bir admin panel** eklendi. Admin panel şunları kapsıyor:

- **Iron-session tabanlı şifre auth** (cookie-presence guard middleware + gerçek doğrulama server action'larda)
- **@uiw/react-md-editor** ile split-view MDX editörü
- **Proje CRUD** (content/projects/*.mdx dosyaları üzerinde)
- **Yazı CRUD** (content/writing/*.mdx dosyaları üzerinde)
- **Yasal sayfa editörü** (5 sayfa: privacy, kvkk, terms, cookies, disclaimer)
- **Dashboard** (istatistik kartları)
- 5 statik TSX yasal sayfasının **MDXContent renderer'a dönüştürülmesi**
- **XLinksSection** bileşeninin proje frontmatter'ından otomatik veri çekecek şekilde güncellenmesi

---

## 2. Çözülen Hatalar

### Hata 1: MDEditor CSS `@import` Build Hatası
**Problem:** Plan, `globals.css`'e `@import "@uiw/react-md-editor/markdown-editor.css"` eklenmesini öngörüyordu. Build başarısız oldu çünkü:
1. `markdown.css` pakette yoktu (sadece `markdown-editor.css` var)
2. Tailwind v4'ün PostCSS işlemcisi paketi "style" condition altında çözemedi

**Çözüm:** `globals.css`'den her iki `@import` kaldırıldı. Bunun yerine `src/app/admin/(panel)/layout.tsx` içine JS import olarak eklendi:
```typescript
import "@uiw/react-md-editor/markdown-editor.css";
```

---

### Hata 2: İç İçe `<html>/<body>` Tag'ları
**Problem:** Admin layout'ları kendi `<html>` ve `<body>` tag'larını tanımlıyordu; bu da root layout'un Navbar/Footer yapısının içine iç içe render edilmelerine yol açıyordu.

**Çözüm:** İki adımlı fix:
1. `src/components/layout/SiteShell.tsx` (yeni) client component oluşturuldu — `usePathname` ile `/admin` path'lerinde Navbar/Footer'ı atlar
2. `src/app/layout.tsx` güncellendi — Navbar/Footer/CookieBanner yerine `<SiteShell>` wrapper kullanıldı
3. Tüm admin nested layout'larından `<html>`/`<body>` tag'ları kaldırıldı

```tsx
// SiteShell.tsx
"use client";
import { usePathname } from "next/navigation";
export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return <>{children}</>;
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <CookieBanner />
    </>
  );
}
```

---

### Hata 3: Hydration Mismatch (`data-color-mode`)
**Problem:** `data-color-mode` attribute'u SSR'da `"light"` (resolvedTheme sunucu tarafında undefined olduğu için) render olurken, client'ta `"dark"` olarak çözümlendi. Console'da hydration hatası verdi.

**Çözüm:** `LegalForm.tsx`, `ProjectForm.tsx` ve `WritingForm.tsx`'deki wrapper div'lere `suppressHydrationWarning` eklendi:
```tsx
<div
  data-color-mode={resolvedTheme === "dark" ? "dark" : "light"}
  suppressHydrationWarning
>
  <MDEditor ... />
</div>
```

---

## 3. Önemli Kod Blokları

### `src/lib/session.ts` (YENİ)
```typescript
import { getIronSession } from "iron-session";
import { cookies } from "next/headers";

interface AdminSession {
  admin?: { authenticated: boolean };
}

const sessionOptions = {
  password: process.env.IRON_SESSION_SECRET!,
  cookieName: "harezmi_admin_session",
  cookieOptions: { secure: process.env.NODE_ENV === "production", httpOnly: true },
};

export async function getAdminSession() {
  return getIronSession<AdminSession>(await cookies(), sessionOptions);
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session.admin?.authenticated) throw new Error("UNAUTHORIZED");
  return session;
}
```

---

### `middleware.ts` Admin Guard Eki
```typescript
// Admin cookie-presence guard (gerçek doğrulama requireAdmin() ile server action'da)
if (url.pathname.startsWith("/admin") && url.pathname !== "/admin/login") {
  const sessionCookie = req.cookies.get("harezmi_admin_session");
  if (!sessionCookie) {
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }
}
```

---

### `src/lib/admin-content.ts` (YENİ — temel fonksiyonlar)
```typescript
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function saveProject(slug: string, frontmatter: ProjectFrontmatter, content: string) {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  fs.writeFileSync(filePath, matter.stringify(content, frontmatter), "utf-8");
}

export function deleteProject(slug: string) {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}
```

---

### `src/app/admin/(panel)/layout.tsx` (MDEditor CSS import)
```typescript
import "@uiw/react-md-editor/markdown-editor.css"; // globals.css'e değil buraya
import { getAdminSession } from "@/lib/session";
import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminPanelLayout({ children }) {
  const session = await getAdminSession();
  if (!session.admin?.authenticated) redirect("/admin/login");
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
```

---

### `src/lib/content.ts` — `getLegalPage()` Eki
```typescript
export function getLegalPage(slug: string): string | null {
  try {
    const filePath = path.join(LEGAL_DIR, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    return matter(raw).content; // frontmatter yok, sadece content
  } catch {
    return null;
  }
}
```

---

### `src/app/page.tsx` — XLinksSection için Otomatik Veri
```typescript
const xThreads = getFeaturedProjects(6)
  .filter((p) => p.xThreadUrl)
  .slice(0, 3)
  .map((p) => ({ label: p.title, description: p.description, url: p.xThreadUrl! }));

// ...
<XLinksSection threads={xThreads} />
```

---

### `src/components/home/XLinksSection.tsx` — Props Tabanlı Hale Getirildi
```typescript
interface XThread { label: string; description: string; url: string; }

export function XLinksSection({ threads }: { threads: XThread[] }) {
  if (threads.length === 0) return null; // xThreadUrl'i olan proje yoksa gizle
  // ... render
}
```

---

## 4. Oluşturulan / Güncellenen Tüm Dosyalar

### YENİ Dosyalar
| Dosya | Açıklama |
|-------|----------|
| `src/lib/session.ts` | iron-session config, getAdminSession, requireAdmin |
| `src/lib/admin-content.ts` | fs CRUD, slugify, matter.stringify |
| `src/components/layout/SiteShell.tsx` | Admin için Navbar/Footer'ı gizleyen wrapper |
| `src/components/admin/AdminSidebar.tsx` | usePathname ile aktif link, logout |
| `src/components/admin/ProjectForm.tsx` | dynamic MDEditor, tüm proje alanları |
| `src/components/admin/WritingForm.tsx` | dynamic MDEditor, yazı alanları |
| `src/components/admin/LegalForm.tsx` | dynamic MDEditor, yerinde kaydetme |
| `src/components/admin/AdminProjectActions.tsx` | Sil onaylama bileşeni |
| `src/components/admin/AdminWritingActions.tsx` | Sil onaylama bileşeni |
| `src/app/admin/(auth)/login/layout.tsx` | Minimal login layout |
| `src/app/admin/(auth)/login/page.tsx` | Login formu, fetch /api/admin/login |
| `src/app/admin/(panel)/layout.tsx` | Session guard, AdminSidebar shell |
| `src/app/admin/(panel)/page.tsx` | Dashboard istatistik kartları |
| `src/app/admin/(panel)/projects/page.tsx` | Proje listesi tablosu |
| `src/app/admin/(panel)/projects/new/page.tsx` | Yeni proje formu |
| `src/app/admin/(panel)/projects/[slug]/edit/page.tsx` | Proje düzenleme |
| `src/app/admin/(panel)/projects/actions.ts` | createProject, updateProject, deleteProjectAction |
| `src/app/admin/(panel)/writings/page.tsx` | Yazı listesi |
| `src/app/admin/(panel)/writings/new/page.tsx` | Yeni yazı formu |
| `src/app/admin/(panel)/writings/[slug]/edit/page.tsx` | Yazı düzenleme |
| `src/app/admin/(panel)/writings/actions.ts` | createWriting, updateWriting, deleteWritingAction |
| `src/app/admin/(panel)/legal/page.tsx` | 5 yasal sayfanın listesi |
| `src/app/admin/(panel)/legal/[slug]/page.tsx` | Yasal sayfa editörü |
| `src/app/admin/(panel)/legal/actions.ts` | saveLegalPage |
| `src/app/api/admin/login/route.ts` | POST: şifre kontrol + session.save() |
| `src/app/api/admin/logout/route.ts` | POST: session.destroy() |
| `content/legal/privacy.mdx` | Gizlilik politikası (TSX'ten dönüştürüldü) |
| `content/legal/kvkk.mdx` | KVKK metni |
| `content/legal/terms.mdx` | Kullanım şartları |
| `content/legal/cookies.mdx` | Çerez politikası (markdown tablo dahil) |
| `content/legal/disclaimer.mdx` | Sorumluluk reddi |

### GÜNCELLENEN Dosyalar
| Dosya | Değişiklik |
|-------|------------|
| `.env.local` | ADMIN_PASSWORD + IRON_SESSION_SECRET eklendi |
| `middleware.ts` | Admin cookie-presence guard eklendi |
| `src/app/layout.tsx` | SiteShell wrapper kullanıldı |
| `src/lib/content.ts` | LEGAL_DIR + getLegalPage() eklendi |
| `src/app/globals.css` | MDEditor @import'ları kaldırıldı |
| `src/app/privacy/page.tsx` | MDXContent renderer'a dönüştürüldü |
| `src/app/kvkk/page.tsx` | MDXContent renderer'a dönüştürüldü |
| `src/app/terms/page.tsx` | MDXContent renderer'a dönüştürüldü |
| `src/app/cookies/page.tsx` | MDXContent renderer'a dönüştürüldü |
| `src/app/disclaimer/page.tsx` | MDXContent renderer'a dönüştürüldü |
| `src/app/page.tsx` | xThreads hesaplaması + XLinksSection'a prop |
| `src/components/home/XLinksSection.tsx` | Props tabanlı, boşsa null döner |

---

## 5. Sonraki Adımlar

### Acil — İçerik Ekle
Admin panel çalışır durumda ama XLinksSection'un içerik göstermesi için proje MDX dosyalarına gerçek X thread URL'leri eklenmesi gerekiyor:
1. `/admin/projects` → her projeyi düzenle
2. **X Thread URL** alanına gerçek tweet URL'ini gir (örn: `https://x.com/harezmidev/status/123456789`)
3. Kaydet → anasayfada "X'te Paylaştıklarım" bölümü otomatik görünecek

### Deployment Öncesi Kontrol Listesi
- [ ] `IRON_SESSION_SECRET` en az 32 karakter olmalı (güçlü bir değerle değiştir)
- [ ] `ADMIN_PASSWORD` güvenli bir şifreyle değiştir
- [ ] `npm run build` → 0 hata (son çalıştırmada 35 sayfa, 0 hata)
- [ ] `/admin/login` → şifre ile giriş testi
- [ ] Proje oluştur → `/projects` sayfasında göründüğünü doğrula
- [ ] Yasal sayfa düzenle → `/privacy` sayfasına yansıdığını doğrula

### Potansiyel İyileştirmeler (İsteğe Bağlı)
- **Görsel yükleme**: Proje MDX'lerine `coverImage` alanı eklenebilir + admin formuna dosya yükleme
- **Admin auth güçlendirme**: Şu an tek şifre; ileride Clerk/NextAuth düşünülebilir
- **Rate limiting** (`/api/contact`): Vercel'de in-memory limiter cold start'ta sıfırlanıyor; production için Upstash Redis önerilir
- **Deployment**: Vercel FS read-only olduğundan admin panel sadece local/self-hosted Node.js'te çalışır — bunu bir VPS'te (Railway, Fly.io, DigitalOcean) host etmeyi düşün

---

## 6. Erişim Bilgileri

| Bilgi | Değer |
|-------|-------|
| Admin URL | `http://localhost:3000/admin` |
| Admin Şifre | `.env.local`'de `ADMIN_PASSWORD` değeri (`sifren123`) |
| Session Cookie | `harezmi_admin_session` |
