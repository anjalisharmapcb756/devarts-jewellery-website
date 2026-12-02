import "server-only";

import { NextResponse } from "next/server";

export type BackendQueryValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Array<string | number | boolean>;

export type BackendProxyOptions = {
  /** Static backend path, for example "/api/checkout/quote". */
  path: string;

  /** Defaults to the incoming request method. */
  method?: string;

  /** Server-generated token only. The helper never reads browser auth headers. */
  accessToken?: string;

  /** JSON body override. If omitted, the incoming JSON body is used. */
  body?: unknown;

  /** Query overrides applied after incoming query parameters. */
  query?: Record<string, BackendQueryValue>;

  /** Defaults to 10 seconds; clamped to 1-30 seconds. */
  timeoutMs?: number;
};

const DEFAULT_TIMEOUT_MS = 10_000;
const MIN_TIMEOUT_MS = 1_000;
const MAX_TIMEOUT_MS = 30_000;
const MAX_JSON_BODY_BYTES = 1_000_000;
const ALLOWED_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]);
const BODY_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

type BodyReadResult =
  | { ok: true; value?: unknown }
  | { ok: false; status: number; message: string };

function jsonError(message: string, status: number): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

function getBackendBaseUrl(): URL | null {
  const configured = process.env.BACKEND_API_URL;
  if (!configured) return null;

  try {
    const url = new URL(configured);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    url.hash = "";
    return url;
  } catch {
    return null;
  }
}

function validatePath(path: string): boolean {
  if (!path.startsWith("/") || path.startsWith("//")) return false;
  if (path.includes("\\") || path.includes("\0")) return false;
  if (path.includes("?") || path.includes("#")) return false;
  if (path.split("/").includes("..")) return false;
  if (/%2e{2}/i.test(path)) return false;
  return true;
}

function resolveTimeout(value: number | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return DEFAULT_TIMEOUT_MS;
  const clamped = Math.trunc(value);
  return Math.min(MAX_TIMEOUT_MS, Math.max(MIN_TIMEOUT_MS, clamped));
}

function safeAcceptHeader(request: Request): string {
  const accept = request.headers.get("accept");
  if (!accept || accept.length > 200 || /[\r\n]/.test(accept)) return "application/json";
  return accept;
}

function buildTargetUrl(request: Request, base: URL, options: BackendProxyOptions): URL {
  if (!validatePath(options.path)) {
    throw new Error("Invalid backend path");
  }

  const basePath = base.pathname.replace(/\/+$/, "");
  const suffix = options.path;
  const pathname =
    basePath &&
    basePath !== "/" &&
    suffix !== basePath &&
    !suffix.startsWith(`${basePath}/`)
      ? `${basePath}${suffix}`
      : suffix;

  const target = new URL(pathname, base.origin);

  const incoming = new URL(request.url);
  incoming.searchParams.forEach((value, key) => {
    target.searchParams.append(key, value);
  });

  if (options.query) {
    for (const [key, value] of Object.entries(options.query)) {
      if (value === undefined || value === null) {
        target.searchParams.delete(key);
        continue;
      }

      target.searchParams.delete(key);

      if (Array.isArray(value)) {
        for (const item of value) {
          target.searchParams.append(key, String(item));
        }
      } else {
        target.searchParams.set(key, String(value));
      }
    }
  }

  return target;
}

async function readJsonBody(request: Request): Promise<BodyReadResult> {
  try {
    const raw = await request.text();
    if (!raw) return { ok: true };

    const byteLength = new TextEncoder().encode(raw).byteLength;
    if (byteLength > MAX_JSON_BODY_BYTES) {
      return {
        ok: false,
        status: 413,
        message: "Request body is too large.",
      };
    }

    return { ok: true, value: JSON.parse(raw) as unknown };
  } catch {
    return {
      ok: false,
      status: 400,
      message: "Invalid JSON request body.",
    };
  }
}

export async function proxyToBackend(
  request: Request,
  options: BackendProxyOptions,
): Promise<NextResponse> {
  const base = getBackendBaseUrl();
  if (!base) {
    return jsonError("Backend is not configured.", 500);
  }

  const method = (options.method ?? request.method).toUpperCase();
  if (!ALLOWED_METHODS.has(method)) {
    return jsonError("Unsupported HTTP method.", 400);
  }

  let target: URL;
  try {
    target = buildTargetUrl(request, base, options);
  } catch {
    return jsonError("Invalid backend request.", 500);
  }

  // Deliberately allow-listed. Browser Cookie, Authorization, Origin, Host,
  // and arbitrary x-* headers are not forwarded.
  const headers = new Headers({
    Accept: safeAcceptHeader(request),
  });

  if (typeof options.accessToken === "string" && options.accessToken.length > 0) {
    headers.set("Authorization", `Bearer ${options.accessToken}`);
  }

  let body: string | undefined;

  if (BODY_METHODS.has(method)) {
    let payload: unknown | undefined;

    if (options.body !== undefined) {
      payload = options.body;
    } else {
      const parsed = await readJsonBody(request);
      if (!parsed.ok) {
        return jsonError(parsed.message, parsed.status);
      }
      payload = parsed.value;
    }

    if (payload !== undefined && payload !== null) {
      try {
        body = JSON.stringify(payload);
      } catch {
        return jsonError("Invalid JSON request body.", 400);
      }
      headers.set("Content-Type", "application/json");
    }
  }

  try {
    const backendResponse = await fetch(target, {
      method,
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(resolveTimeout(options.timeoutMs)),
    });

    const text = await backendResponse.text();

    if (
      !text ||
      backendResponse.status === 204 ||
      backendResponse.status === 205 ||
      backendResponse.status === 304
    ) {
      return new NextResponse(null, { status: backendResponse.status });
    }

    let payload: unknown;
    try {
      payload = JSON.parse(text) as unknown;
    } catch {
      return jsonError("Backend returned an invalid response.", 502);
    }

    return NextResponse.json(payload, { status: backendResponse.status });
  } catch (error: unknown) {
    const timedOut =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");

    return jsonError(
      timedOut ? "Backend request timed out." : "Backend is unavailable.",
      timedOut ? 504 : 502,
    );
  }
}
