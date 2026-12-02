import "server-only";

import { SignJWT } from "jose";
import { getSession } from "@/lib/auth/session";

const BACKEND_TOKEN_ISSUER = "vara-backend";
const BACKEND_TOKEN_AUDIENCE = "vara-customer";
const BACKEND_TOKEN_TYPE = "customer";
const BACKEND_TOKEN_TTL = "5m";

function getAuthSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("Missing or invalid AUTH_SECRET. Set a secret of at least 16 characters.");
  }
  return new TextEncoder().encode(secret);
}

export async function getBackendCustomerToken(): Promise<string | null> {
  const session = await getSession();
  if (!session) return null;

  const { sub, email, role } = session;

  if (typeof sub !== "string" || sub.trim().length === 0) return null;
  if (typeof email !== "string" || email.trim().length === 0) return null;
  if (role !== "customer" && role !== "admin") return null;

  const claims: Record<string, unknown> = {
    typ: BACKEND_TOKEN_TYPE,
    email: email.trim(),
    role,
  };

  if (typeof session.name === "string") {
    claims.name = session.name;
  }

  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer(BACKEND_TOKEN_ISSUER)
    .setAudience(BACKEND_TOKEN_AUDIENCE)
    .setSubject(sub.trim())
    .setExpirationTime(BACKEND_TOKEN_TTL)
    .sign(getAuthSecret());
}
