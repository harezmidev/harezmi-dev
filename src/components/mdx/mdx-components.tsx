import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function getMDXComponents(): MDXComponents {
  return {
    h1: ({ className, ...props }) => (
      <h1
        className={cn(
          "text-3xl font-bold tracking-tight mt-8 mb-4 first:mt-0",
          className
        )}
        {...props}
      />
    ),
    h2: ({ className, ...props }) => (
      <h2
        className={cn(
          "text-2xl font-semibold tracking-tight mt-8 mb-4 border-b border-border pb-2",
          className
        )}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        className={cn("text-xl font-semibold tracking-tight mt-6 mb-3", className)}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={cn("leading-7 mb-4 text-foreground/90", className)}
        {...props}
      />
    ),
    a: ({ href, className, ...props }) => {
      const isExternal = href?.startsWith("http");
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "text-primary underline underline-offset-4 hover:text-primary/80 transition-colors",
              className
            )}
            {...props}
          />
        );
      }
      return (
        <Link
          href={href ?? "/"}
          className={cn(
            "text-primary underline underline-offset-4 hover:text-primary/80 transition-colors",
            className
          )}
          {...props}
        />
      );
    },
    ul: ({ className, ...props }) => (
      <ul
        className={cn("list-disc list-inside space-y-1 mb-4 text-foreground/90", className)}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        className={cn("list-decimal list-inside space-y-1 mb-4 text-foreground/90", className)}
        {...props}
      />
    ),
    li: ({ className, ...props }) => (
      <li className={cn("leading-7", className)} {...props} />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={cn(
          "border-l-4 border-primary/50 pl-4 italic text-muted-foreground my-4",
          className
        )}
        {...props}
      />
    ),
    code: ({ className, ...props }) => (
      <code
        className={cn(
          "relative rounded bg-muted px-1.5 py-0.5 text-sm font-mono text-primary",
          className
        )}
        {...props}
      />
    ),
    pre: ({ className, ...props }) => (
      <pre
        className={cn(
          "overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm my-4",
          className
        )}
        {...props}
      />
    ),
    hr: ({ ...props }) => (
      <hr className="border-border my-8" {...props} />
    ),
  };
}
