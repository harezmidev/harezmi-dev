"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

const CONSENT_KEY = "harezmi_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  }

  function reject() {
    localStorage.setItem(CONSENT_KEY, "rejected");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Çerez bildirimi"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50 rounded-2xl border border-border bg-card p-5 shadow-xl"
    >
      <div className="flex items-start gap-3">
        <Cookie className="h-5 w-5 text-primary mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-medium mb-1">Çerez Bildirimi</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Bu site yalnızca oturum ve güvenlik amaçlı teknik çerezler
            kullanmaktadır. Analitik veya reklam çerezi bulunmamaktadır.
          </p>
        </div>
      </div>

      <div className="flex gap-2 mt-4 justify-end">
        <Button variant="outline" size="sm" onClick={reject}>
          Reddet
        </Button>
        <Button size="sm" onClick={accept}>
          Kabul Et
        </Button>
      </div>
    </div>
  );
}
