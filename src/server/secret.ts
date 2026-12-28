import { createHash } from 'node:crypto';
import type { Server } from '@vyoh/server';
import { secretSchema } from '../contract/secret.ts';

/**
 * Shows which secret this version runs with. The real one is long and random, so nobody
 * can guess it from the start of its hash.
 */
export async function secret(app: Server): Promise<void> {
  const value = process.env.TRIAL_SECRET;
  if (!value) throw new Error('There is no TRIAL_SECRET.');
  const fingerprint = createHash('sha256').update(value).digest('hex').slice(0, 12);
  app.get('/secret', { schema: { response: { 200: secretSchema } } }, async () => ({
    fingerprint,
    isExample: app.deployment.hasExampleSecrets,
  }));
}
