import { connection } from "next/server";
import { NextResponse } from "next/server";
import { proxyToBackend } from "@/lib/server/backend-proxy";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  await connection();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { message: "Invalid request body.", code: "VALIDATION_ERROR" } }, { status: 400 });
  }

  const email = String((body as { email?: unknown } | null)?.email ?? "").trim().toLowerCase();
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json({ error: { message: "Enter a valid email address.", code: "VALIDATION_ERROR" } }, { status: 400 });
  }

  const proxyResponse = await proxyToBackend(request, {
    path: "/api/newsletter/subscribe",
    method: "POST",
    body: { email },
  });

  if (proxyResponse.ok) {
    return NextResponse.json({ ok: true });
  }

  const payload: unknown = await proxyResponse.json().catch(() => null);
  let message = "Unable to subscribe right now. Please try again.";
  let code = "SUBSCRIPTION_FAILED";

  if (isRecord(payload) && isRecord(payload.error)) {
    if (typeof payload.error.message === "string" && payload.error.message) {
      message = payload.error.message;
    }
    if (typeof payload.error.code === "string" && payload.error.code) {
      code = payload.error.code;
    }
  } else if (isRecord(payload) && typeof payload.error === "string" && payload.error) {
    message = payload.error;
  }

  return NextResponse.json({ error: { message, code } }, { status: proxyResponse.status });
}
