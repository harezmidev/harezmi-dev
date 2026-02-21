import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  // Get client IP
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "anonymous";

  // Rate limiting
  const { allowed, remaining, resetAt } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: "Çok fazla istek gönderildi. Lütfen bir dakika bekleyin." },
      {
        status: 429,
        headers: {
          "X-RateLimit-Limit": "3",
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
          "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  // Parse body
  let body: { name?: unknown; email?: unknown; message?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek formatı." }, { status: 400 });
  }

  const { name, email, message } = body;

  // Validation
  if (
    typeof name !== "string" ||
    name.trim().length === 0 ||
    name.length > 100
  ) {
    return NextResponse.json({ error: "Geçerli bir isim girin." }, { status: 422 });
  }

  if (
    typeof email !== "string" ||
    !email.includes("@") ||
    email.length > 200
  ) {
    return NextResponse.json({ error: "Geçerli bir e-posta girin." }, { status: 422 });
  }

  if (
    typeof message !== "string" ||
    message.trim().length === 0 ||
    message.length > 2000
  ) {
    return NextResponse.json(
      { error: "Mesaj 1-2000 karakter arasında olmalıdır." },
      { status: 422 }
    );
  }

  // TODO: Send email via Resend
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({ from: ..., to: ..., subject: ..., text: ... });

  console.log("[contact] New message:", {
    name: name.trim(),
    email: email.trim(),
    messageLength: message.length,
    ip,
  });

  return NextResponse.json(
    { success: true },
    {
      headers: {
        "X-RateLimit-Limit": "3",
        "X-RateLimit-Remaining": String(remaining),
        "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
      },
    }
  );
}
