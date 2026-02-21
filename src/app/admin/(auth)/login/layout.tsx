import type { ReactNode } from "react";

export const metadata = {
  title: "Admin Girişi — harezmi.dev",
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      {children}
    </div>
  );
}
