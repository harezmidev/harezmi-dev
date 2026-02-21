import { NextRequest, NextResponse } from "next/server";

const SITE_DOMAIN = "harezmi.dev";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const url = req.nextUrl.clone();

  // [1] www → canonical redirect
  if (host === `www.${SITE_DOMAIN}`) {
    url.host = SITE_DOMAIN;
    url.port = "";
    return NextResponse.redirect(url, { status: 301 });
  }

  // [2] Wildcard subdomain rewrite
  // Only in production; localhost/preview is skipped
  const isSubdomain =
    host.endsWith(`.${SITE_DOMAIN}`) && host !== `www.${SITE_DOMAIN}`;
  if (isSubdomain) {
    const subdomain = host.replace(`.${SITE_DOMAIN}`, "");
    if (/^[a-z0-9-]+$/.test(subdomain)) {
      url.pathname = `/p/${subdomain}${url.pathname === "/" ? "" : url.pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // [3] Admin panel guard — cookie presence check (real auth via requireAdmin() in server actions)
  if (
    url.pathname.startsWith("/admin") &&
    url.pathname !== "/admin/login"
  ) {
    const sessionCookie = req.cookies.get("harezmi_admin_session");
    if (!sessionCookie) {
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  // [4] Security headers on every response
  const response = NextResponse.next();
  applySecurityHeaders(response);
  return response;
}

function applySecurityHeaders(res: NextResponse) {
  const h = res.headers;
  h.set("X-Content-Type-Options", "nosniff");
  h.set("X-Frame-Options", "DENY");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );
  h.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );
  h.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'", // next-themes FOUT script requires this
      "style-src 'self' 'unsafe-inline'", // Tailwind inline styles
      "img-src 'self' data: blob: https:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ")
  );
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|ttf|woff|woff2)$).*)",
  ],
};
