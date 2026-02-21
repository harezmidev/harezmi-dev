import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      {/* Big 404 */}
      <div className="text-8xl sm:text-9xl font-bold text-primary/10 select-none leading-none mb-6">
        404
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
        Sayfa Bulunamadı
      </h1>
      <p className="text-muted-foreground max-w-md mb-8">
        Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir.
        Belki de bir proje arıyorsunuzdur?
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4 mr-2" />
            Ana Sayfaya Dön
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/projects">
            <Search className="h-4 w-4 mr-2" />
            Projelere Bak
          </Link>
        </Button>
      </div>
    </div>
  );
}
