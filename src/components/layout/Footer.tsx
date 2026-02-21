import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const LINKS = {
  site: [
    { href: "/projects", label: "Projeler" },
    { href: "/labs", label: "Labs" },
    { href: "/writing", label: "Yazılar" },
    { href: "/about", label: "Hakkında" },
    { href: "/contact", label: "İletişim" },
  ],
  legal: [
    { href: "/privacy", label: "Gizlilik" },
    { href: "/kvkk", label: "KVKK" },
    { href: "/terms", label: "Kullanım Şartları" },
    { href: "/cookies", label: "Çerezler" },
    { href: "/disclaimer", label: "Yasal Uyarı" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/40 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-lg font-bold tracking-tight">
              harezmi<span className="text-primary">.dev</span>
            </Link>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Yapay zeka, fintech ve geliştirici araçları üzerine açık projeler
              inşa ediyorum.
            </p>
          </div>

          <div>
            <p className="text-sm font-medium mb-3">Site</p>
            <ul className="space-y-2">
              {LINKS.site.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium mb-3">Sosyal</p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://x.com/harezmidev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  X (Twitter)
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/harezmi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium mb-3">Yasal</p>
            <ul className="space-y-2">
              {LINKS.legal.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {year} harezmi.dev · Tüm hakları saklıdır.</p>
          <p>
            Türkiye 🇹🇷 · Yalnızca teknik çerezler kullanılmaktadır.
          </p>
        </div>
      </div>
    </footer>
  );
}
