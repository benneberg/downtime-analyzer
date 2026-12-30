/**
 * Safely parse a fetch Response as JSON.
 * Prevents cryptic WebKit/Safari errors ("The string did not match the expected pattern.")
 * when a proxy, redirect, or SPA fallback returns HTML or empty text instead of JSON.
 */
export async function parseJsonResponse<T = any>(res: Response): Promise<T> {
  const contentType = res.headers.get("content-type") || "";
  const rawText = await res.text();

  if (!rawText.trim()) {
    throw new Error(`Empty response received from server (HTTP ${res.status}).`);
  }

  const looksLikeJson =
    contentType.toLowerCase().includes("application/json") ||
    rawText.trimStart().startsWith("{") ||
    rawText.trimStart().startsWith("[");

  if (!looksLikeJson) {
    throw new Error(
      `Expected JSON from server but received ${contentType || "non-JSON content"} (HTTP ${res.status}).`
    );
  }

  try {
    return JSON.parse(rawText) as T;
  } catch {
    throw new Error(`Server returned malformed JSON (HTTP ${res.status}).`);
  }
}

export async function fetchJson<T = any>(
  path: string,
  init?: RequestInit
): Promise<{ ok: boolean; status: number; data: T }> {
  const url =
    typeof window !== "undefined" && path.startsWith("/")
      ? new URL(path, window.location.origin).toString()
      : path;

  const headers = new Headers(init?.headers);
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  const res = await fetch(url, {
    ...init,
    headers,
    cache: "no-store",
  });

  const data = await parseJsonResponse<T>(res);
  return { ok: res.ok, status: res.status, data };
}
