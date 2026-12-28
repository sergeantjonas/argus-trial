import { createHash } from 'node:crypto';
import { afterAll, expect, test } from 'vitest';
import { secretSchema } from '../src/contract/secret.ts';
import { buildApp } from '../src/server/app.ts';

const app = buildApp({ logger: false });
afterAll(() => app.close());

test('GET /api/secret shows the start of the hash and not the value', async () => {
  const response = await app.inject({ method: 'GET', url: '/api/secret' });

  expect(response.statusCode).toBe(200);
  const hash = createHash('sha256').update('example').digest('hex');
  const answer = secretSchema.parse(response.json());
  expect(answer).toEqual({ fingerprint: hash.slice(0, 12), isExample: true });
  expect(Object.values(answer)).not.toContain('example');
});
