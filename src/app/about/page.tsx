import type { Metadata } from "next";
import Link from "next/link";
import { Github, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Hakkında",
  description:
    "Harezmi hakkında — yazılım geliştirici, ürün inşaatçısı. Yapay zeka, fintech ve geliştirici araçları üzerine projeler.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          Hakkında
        </h1>

        <div className="space-y-5 text-base leading-relaxed text-foreground/90">
          <p>
            Merhaba — ben <strong>Harezmi</strong>. Yazılım geliştirici ve ürün
            inşaatçısıyım. Yapay zeka, fintech ve geliştirici araçları alanında
            projeler geliştiriyorum.
          </p>

          <p>
            Temel ilgi alanlarım: AI tabanlı araçlar, finansal veri analizi ve
            geliştirici deneyimini iyileştiren ürünler. Projelerin büyük
            çoğunluğunu açık kaynak olarak paylaşıyorum.
          </p>

          <p>
            <strong>Build in public</strong> felsefesiyle hareket ediyorum —
            fikir aşamasından production&apos;a kadar tüm süreci X&apos;te
            paylaşıyorum. Başarılar kadar başarısızlıklar ve öğrenmeler de
            önemli.
          </p>

          <p>
            Yeni iş birlikleri veya sadece sohbet için{" "}
            <Link href="/contact" className="text-primary hover:underline">
              iletişime geçebilirsiniz
            </Link>
            .
          </p>
        </div>
      </div>

      {/* Stack */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Kullandığım Teknolojiler</h2>
        <div className="flex flex-wrap gap-2">
          {[
            "TypeScript",
            "Next.js",
            "React",
            "Python",
            "FastAPI",
            "PostgreSQL",
            "Redis",
            "OpenAI API",
            "Vercel",
            "Docker",
          ].map((tech) => (
            <span
              key={tech}
              className="text-sm font-mono px-3 py-1.5 rounded-lg bg-muted text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Social */}
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" asChild>
          <a
            href="https://github.com/harezmi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="h-4 w-4 mr-2" />
            GitHub
          </a>
        </Button>
        <Button variant="outline" asChild>
          <a
            href="https://x.com/harezmidev"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Twitter className="h-4 w-4 mr-2" />
            X (Twitter)
          </a>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/contact">
            <Mail className="h-4 w-4 mr-2" />
            İletişim
          </Link>
        </Button>
      </div>
    </div>
  );
}
