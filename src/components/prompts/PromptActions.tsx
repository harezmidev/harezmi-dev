"use client";

import { useState, useMemo } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";

const AI_PLATFORMS = [
  { key: "chatgpt", label: "ChatGPT'te Dene", url: "https://chatgpt.com/" },
  { key: "claude", label: "Claude'da Dene", url: "https://claude.ai/new" },
  { key: "gemini", label: "Gemini'de Dene", url: "https://gemini.google.com/" },
];

function extractVariables(text: string): string[] {
  const matches = Array.from(text.matchAll(/\{\{([^}]+)\}\}/g));
  return [...new Set(matches.map((m) => m[1]))];
}

export function PromptActions({ promptText }: { promptText: string }) {
  const variables = useMemo(() => extractVariables(promptText), [promptText]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const resolvedText = useMemo(() => {
    let result = promptText;
    for (const [key, val] of Object.entries(values)) {
      if (val) result = result.replaceAll(`{{${key}}}`, val);
    }
    return result;
  }, [promptText, values]);

  async function copyText(key: string) {
    await navigator.clipboard.writeText(resolvedText);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  async function tryPlatform(url: string, key: string) {
    await navigator.clipboard.writeText(resolvedText);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="space-y-4">
      {/* Variable inputs */}
      {variables.length > 0 && (
        <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
          <p className="text-sm font-medium">
            Değişkenleri Doldur
            <span className="ml-2 text-xs text-muted-foreground font-normal">
              (isteğe bağlı — boş bırakılırsa placeholder kalır)
            </span>
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {variables.map((v) => (
              <div key={v}>
                <label className="block text-xs text-muted-foreground mb-1 font-mono">
                  {`{{${v}}}`}
                </label>
                <input
                  type="text"
                  placeholder={`${v} için değer girin`}
                  value={values[v] ?? ""}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [v]: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Prompt preview */}
      <div className="relative">
        <pre className="p-4 pr-12 rounded-xl border border-border bg-muted/30 text-sm whitespace-pre-wrap leading-relaxed font-mono max-h-72 overflow-y-auto">
          {resolvedText}
        </pre>
        <button
          onClick={() => copyText("preview")}
          className="absolute top-3 right-3 p-1.5 rounded-md border border-border bg-background hover:bg-muted transition-colors"
          title="Kopyala"
        >
          {copiedKey === "preview" ? (
            <Check size={14} className="text-green-500" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => copyText("main")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted transition-colors"
        >
          {copiedKey === "main" ? (
            <Check size={14} className="text-green-500" />
          ) : (
            <Copy size={14} />
          )}
          {copiedKey === "main" ? "Kopyalandı!" : "Kopyala"}
        </button>

        {AI_PLATFORMS.map((platform) => (
          <button
            key={platform.key}
            onClick={() => tryPlatform(platform.url, platform.key)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {copiedKey === platform.key ? (
              <Check size={14} />
            ) : (
              <ExternalLink size={14} />
            )}
            {platform.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        &ldquo;Dene&rdquo; butonuna tıkladığında prompt panoya kopyalanır ve ilgili platform
        yeni sekmede açılır — yapıştır (Ctrl+V) ile kullan.
      </p>
    </div>
  );
}
