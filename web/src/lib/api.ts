const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';
const INTERNAL_API_URL =
  process.env.INTERNAL_API_URL ?? PUBLIC_API_URL;

function resolveBaseUrl(): string {
  if (typeof window === 'undefined') {
    return INTERNAL_API_URL;
  }

  return PUBLIC_API_URL;
}

export class ApiError extends Error {
  status: number;
  body?: unknown;

  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

type FetchOptions = RequestInit & {
  revalidate?: number;
  authToken?: string;
};

export async function apiFetch<T>(
  path: string,
  { revalidate, authToken, ...init }: FetchOptions = {}
): Promise<T> {
  const baseUrl = resolveBaseUrl();
  const url = `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;

  const headers = new Headers(init.headers ?? {});
  headers.set('Accept', 'application/json');

  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (authToken) {
    headers.set('Authorization', `Bearer ${authToken}`);
  }

  const fetchInit: RequestInit & { next?: Record<string, unknown> } = {
    cache: init.cache ?? 'no-store',
    ...init,
    headers
  };

  if (revalidate !== undefined) {
    fetchInit.next = { ...(fetchInit.next ?? {}), revalidate };
  }

  const response = await fetch(url, fetchInit);

  const contentType = response.headers.get('content-type');
  let parsedBody: unknown;
  let rawBody: string | null = null;

  if (contentType?.includes('application/json')) {
    parsedBody = await response.json();
  } else {
    rawBody = await response.text();
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `API request failed with status ${response.status}`,
      parsedBody ?? rawBody ?? undefined
    );
  }

  return (parsedBody ?? (rawBody as unknown)) as T;
}
