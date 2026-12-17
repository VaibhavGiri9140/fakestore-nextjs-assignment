// Reusable HTTP helper. Every request in the app goes through apiFetch so that
// the base URL, JSON handling and error handling live in exactly one place.

export const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://fakestoreapi.com";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    // fetch only rejects on network failure (offline, DNS, CORS...)
    throw new ApiError("Network error. Please check your connection.", 0);
  }

  if (!response.ok) {
    // The login endpoint returns a plain-text message on failure
    const text = await response.text().catch(() => "");
    throw new ApiError(text || `Request failed (${response.status})`, response.status);
  }

  // Some endpoints return `null` for unknown ids, so parse defensively
  const text = await response.text();
  return (text ? JSON.parse(text) : null) as T;
}
