import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "@/types/content";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  Idea: {
    label: "Fikir",
    className: "bg-muted text-muted-foreground border-muted",
  },
  WIP: {
    label: "Geliştiriliyor",
    className: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  },
  Beta: {
    label: "Beta",
    className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  Shipped: {
    label: "Yayında",
    className: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  },
  Archived: {
    label: "Arşiv",
    className: "bg-muted text-muted-foreground/60 border-muted/50",
  },
};

interface Props {
  status: ProjectStatus;
  className?: string;
}

export function StatusBadge({ status, className }: Props) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn(config.className, "text-xs font-medium", className)}
    >
      {config.label}
    </Badge>
  );
}
