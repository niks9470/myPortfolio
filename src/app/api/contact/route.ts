import { NextResponse } from "next/server";
import { parseContact, validateContact, type ContactResponse } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best effort: this lives in one server instance's memory. For strict limits,
// add a Vercel Firewall rule or a shared store.
const attempts = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  if (attempts.size > 500) {
    for (const [k, times] of attempts) {
      if (times.every((t) => now - t >= WINDOW_MS)) attempts.delete(k);
    }
  }
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  attempts.set(key, [...recent, now]);
  return false;
}

function reply(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ ok: false, code: "failed" }, 400);
  }

  const values = parseContact(body);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return reply({ ok: false, code: "invalid", errors }, 422);

  // Hidden field that people never see. Anything filling it in is a bot.
  if ((body as Record<string, unknown>).website) return reply({ ok: false, code: "failed" }, 400);

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !to) return reply({ ok: false, code: "not_configured" }, 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) return reply({ ok: false, code: "rate_limited" }, 429);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: values.email,
        subject: `Portfolio: ${values.subject}`,
        text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      const problem = (await response.json().catch(() => null)) as { name?: string } | null;
      console.error("Resend rejected the message", response.status, problem?.name ?? "unknown");
      return reply({ ok: false, code: "failed" }, 502);
    }
    return reply({ ok: true }, 200);
  } catch (error) {
    console.error("Could not reach Resend", error instanceof Error ? error.name : "unknown");
    return reply({ ok: false, code: "failed" }, 502);
  }
}
