"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, CheckCircle, XCircle, Loader2 } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error" | "rate-limited";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.status === 429) {
        setState("rate-limited");
        return;
      }

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(body.error ?? "Bir hata oluştu.");
        setState("error");
        return;
      }

      setState("success");
      form.reset();
    } catch {
      setErrorMessage("Bağlantı hatası. Lütfen tekrar deneyin.");
      setState("error");
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          İletişim
        </h1>
        <p className="text-muted-foreground text-lg">
          İş birliği, soru veya sadece merhaba demek için yazabilirsiniz.
        </p>
      </div>

      {state === "success" ? (
        <div className="flex flex-col items-center text-center gap-4 py-12">
          <CheckCircle className="h-12 w-12 text-emerald-500" />
          <h2 className="text-xl font-semibold">Mesajınız iletildi!</h2>
          <p className="text-muted-foreground">
            En kısa sürede geri dönmeye çalışacağım.
          </p>
          <Button variant="outline" onClick={() => setState("idle")}>
            Yeni Mesaj
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Ad Soyad
              </label>
              <Input
                id="name"
                name="name"
                placeholder="Ada Lovelace"
                required
                disabled={state === "loading"}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                E-posta
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="ada@example.com"
                required
                disabled={state === "loading"}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">
              Mesaj
            </label>
            <Textarea
              id="message"
              name="message"
              placeholder="Merhaba, ..."
              rows={6}
              required
              maxLength={2000}
              disabled={state === "loading"}
            />
          </div>

          {state === "rate-limited" && (
            <div className="flex items-center gap-2 text-sm text-amber-500 bg-amber-500/10 rounded-lg px-4 py-3">
              <XCircle className="h-4 w-4 shrink-0" />
              Çok fazla istek gönderildi. Lütfen bir dakika bekleyip tekrar deneyin.
            </div>
          )}

          {state === "error" && (
            <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg px-4 py-3">
              <XCircle className="h-4 w-4 shrink-0" />
              {errorMessage}
            </div>
          )}

          <Button
            type="submit"
            disabled={state === "loading"}
            className="w-full sm:w-auto"
          >
            {state === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Gönderiliyor...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Gönder
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
