const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080';

export async function apiFetch<T>(path: string, options?: RequestInit & { revalidate?: number }): Promise<T> {
  const { revalidate, ...fetchOptions } = options ?? {};
  const res = await fetch(`${BASE_URL}${path}`, {
    ...fetchOptions,
    next: revalidate !== undefined ? { revalidate } : undefined,
  });
  if (!res.ok) throw new Error(`API error: ${res.status} ${path}`);
  return res.json() as Promise<T>;
}
