import { Twitter, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface XThread {
  label: string;
  description: string;
  url: string;
}

export function XLinksSection({ threads }: { threads: XThread[] }) {
  if (threads.length === 0) return null;

  return (
    <section className="py-16 border-t border-border/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              X&apos;te Paylaştıklarım
            </h2>
            <p className="text-muted-foreground mt-1">
              Build in public — süreçleri ve öğrenmeleri paylaşıyorum
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a
              href="https://x.com/harezmidev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Twitter className="h-4 w-4" />
              Takip Et
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {threads.map((thread) => (
            <a
              key={thread.label}
              href={thread.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-xl border border-border hover:border-primary/40 hover:bg-muted/20 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <Twitter className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
              <p className="font-medium text-sm mt-3 group-hover:text-primary transition-colors">
                {thread.label}
              </p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {thread.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
