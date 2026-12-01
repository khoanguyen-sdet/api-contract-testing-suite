import { describe, it, expect } from 'vitest';
import { ApiClient } from '../src/client/ApiClient';
import { UserListSchema, UserSchema } from '../src/schemas/user.schema';

const BASE_URL = process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com';
const SLA_MAX_MS = 2000;

describe('Users API Contract & SLA Suite', () => {
  const client = new ApiClient(BASE_URL);

  it('GET /users matches UserListSchema and meets latency SLA', async () => {
    const res = await client.get<unknown>('/users');

    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toContain('application/json');
    expect(res.durationMs).toBeLessThan(SLA_MAX_MS);

    const parsed = UserListSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
  });

  it('GET /users/1 matches single UserSchema', async () => {
    const res = await client.get<unknown>('/users/1');

    expect(res.status).toBe(200);
    const parsed = UserSchema.safeParse(res.body);
    expect(parsed.success).toBe(true);
  });

  it('GET /users/999999 returns 404 Not Found', async () => {
    const res = await client.get<unknown>('/users/999999');
    expect(res.status).toBe(404);
  });
});
