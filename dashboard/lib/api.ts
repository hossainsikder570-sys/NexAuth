const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

interface ApiOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

async function request<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  const token = typeof window !== 'undefined' ? localStorage.getItem('nexauth_token') : null;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || `API request failed: ${response.status}`);
  }

  return data;
}

export const api = {
  getGuild: (id: string) => request<{ success: boolean; data: unknown }>(`/guild/${id}`),
  getUser: (id: string) => request<{ success: boolean; data: unknown }>(`/user/${id}`),
  getPassport: (id: string) => request<{ success: boolean; data: unknown }>(`/passport/${id}`),
  getStatistics: (guildId?: string) => {
    const query = guildId ? `?guildId=${guildId}` : '';
    return request<{ success: boolean; data: unknown }>(`/statistics${query}`);
  },
  getLogs: (params: { guildId?: string; type?: string; userId?: string; limit?: number; offset?: number }) => {
    const searchParams = new URLSearchParams();
    if (params.guildId) searchParams.set('guildId', params.guildId);
    if (params.type) searchParams.set('type', params.type);
    if (params.userId) searchParams.set('userId', params.userId);
    if (params.limit) searchParams.set('limit', params.limit.toString());
    if (params.offset) searchParams.set('offset', params.offset.toString());
    return request<{ success: boolean; data: unknown }>(`/logs?${searchParams}`);
  },
  verify: (body: { code: string; captchaToken: string; guildId: string; consentToShare?: boolean }) =>
    request<{ success: boolean; data: unknown }>('/verify', { method: 'POST', body }),
  revokePassport: (verificationId: string, reason?: string) =>
    request<{ success: boolean; data: unknown }>(`/passport/${verificationId}/revoke`, { method: 'POST', body: { reason } })
};
