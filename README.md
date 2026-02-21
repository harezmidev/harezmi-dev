# harezmi.dev

Kişisel portföy + proje kataloğu sitesi. Next.js 16 + TypeScript + Tailwind CSS v4 + shadcn/ui ile inşa edilmiştir.

## Özellikler

- **Proje Kataloğu** — Arama, etiket filtresi ve sıralama ile tüm projeler
- **MDX İçerik** — Veritabanı olmadan MDX tabanlı içerik yönetimi
- **Dinamik OG Görseller** — Edge runtime ile 1200×630 PNG üretimi
- **Wildcard Subdomain** — `kmquant.harezmi.dev` → `/p/kmquant` rewrite
- **Güvenlik Başlıkları** — CSP, HSTS, X-Frame-Options, Referrer-Policy
- **Dark Mode** — next-themes ile flash-free tema geçişi
- **Çerez Banner** — KVKK uyumlu, yalnızca teknik çerezler
- **Contact Form** — In-memory rate limiting ile spam koruması
- **SEO** — JSON-LD, sitemap, robots.txt, generateMetadata

## Hızlı Başlangıç

```bash
# Bağımlılıkları yükle
npm install

# .env.local oluştur
cp .env.example .env.local

# Geliştirme sunucusunu başlat
npm run dev
```

## Proje Yapısı

```
content/
├── projects/    # MDX proje dosyaları
└── writing/     # MDX yazı dosyaları

src/
├── app/         # Next.js App Router sayfaları
├── components/  # UI bileşenleri
├── lib/         # Yardımcı fonksiyonlar (content.ts, seo.ts, ...)
└── types/       # TypeScript arayüzleri
```

## İçerik Ekleme

### Yeni Proje

`content/projects/proje-slug.mdx` dosyası oluştur:

```yaml
---
title: "Proje Adı"
slug: "proje-slug"
description: "Kısa açıklama."
status: "WIP"  # Idea | WIP | Beta | Shipped | Archived
tags: ["AI", "Web Dev"]
stack: ["Next.js", "Python"]
demoUrl: "https://demo.harezmi.dev"
repoUrl: "https://github.com/harezmi/proje"
featured: false
date: "2025-01-01"
---

## İçerik buraya gelir...
```

### Yeni Yazı

`content/writing/yazi-slug.mdx` dosyası oluştur:

```yaml
---
title: "Yazı Başlığı"
slug: "yazi-slug"
description: "Kısa açıklama."
date: "2025-01-01"
tags: ["AI", "TypeScript"]
---

## İçerik buraya gelir...
```

## Dağıtım (Vercel)

1. GitHub'a push et
2. vercel.com'da projeyi import et
3. Environment Variables ekle: `NEXT_PUBLIC_SITE_URL=https://harezmi.dev`
4. Domain ayarları:
   - `harezmi.dev` → Production
   - `www.harezmi.dev` → Redirect
   - `*.harezmi.dev` → Production (wildcard)

## DNS Kayıtları

| Type  | Name | Value                    |
|-------|------|--------------------------|
| A     | @    | 76.76.21.21              |
| A     | www  | 76.76.21.21              |
| CNAME | *    | cname.vercel-dns.com.    |

## Teknoloji Yığını

- **Framework**: Next.js 16 (App Router)
- **Dil**: TypeScript
- **Stil**: Tailwind CSS v4 + shadcn/ui
- **İçerik**: MDX + gray-matter + next-mdx-remote
- **Tema**: next-themes
- **İkonlar**: lucide-react
- **Host**: Vercel

## Lisans

MIT
