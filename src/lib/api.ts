import { headers as nextHeaders } from 'next/headers';

class UnauthorizedError extends Error {
  code = 401;
}

const getBaseUrl = () => {
  if (typeof window !== 'undefined') return '';

  const baseUrl = process.env.NEXT_PUBLIC_URL;

  if (!baseUrl) {
    throw new Error('No baseUrl provided');
  }

  return process.env.NEXT_PUBLIC_URL;
};

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (typeof window === 'undefined') {
    const incomingHeaders = await nextHeaders();
    incomingHeaders.forEach((value, key) => {
      if (key.toLowerCase() === 'cookie') {
        headers.set(key, value);
      }
    });
  }

  const res = await fetch(`${getBaseUrl()}/api/proxy${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
      return Promise.reject(new Error('Unauthorized'));
    } else {
      throw new UnauthorizedError('Unauthorized');
    }
  }

  if (!res.ok) {
    throw new Error(`API call failed with status ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string, options?: RequestInit): Promise<T> =>
    apiFetch<T>(path, { ...options, method: 'GET' }),
  post: <T>(path: string, body: unknown, options?: RequestInit): Promise<T> =>
    apiFetch<T>(path, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
      headers: { ...options?.headers, 'Content-Type': 'application/json' },
    }),
};
