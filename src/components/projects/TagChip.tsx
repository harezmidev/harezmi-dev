import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Props {
  tag: string;
  className?: string;
  onClick?: () => void;
  active?: boolean;
}

export function TagChip({ tag, className, onClick, active }: Props) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "cursor-default text-xs transition-colors",
        onClick && "cursor-pointer hover:bg-primary/20",
        active && "bg-primary/20 text-primary border-primary/30",
        className
      )}
      onClick={onClick}
    >
      {tag}
    </Badge>
  );
}
