export interface ApiResponse<T> {
  status: number;
  headers: Headers;
  body: T;
  durationMs: number;
}

export class ApiClient {
  constructor(private readonly baseUrl: string) {}

  async get<T>(path: string): Promise<ApiResponse<T>> {
    const start = performance.now();
    const res = await fetch(`${this.baseUrl}${path}`, {
      headers: {
        Accept: 'application/json',
        'X-Correlation-Id': crypto.randomUUID(),
      },
    });
    const durationMs = Math.round(performance.now() - start);
    const body = (await res.json()) as T;

    return {
      status: res.status,
      headers: res.headers,
      body,
      durationMs,
    };
  }
}
