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
  // Good in every check, and broken once it is live: to see the server go back by itself.
  const { deployNumber, isCheck, hasExampleSecrets } = app.deployment;
  if (deployNumber !== null && !isCheck && !hasExampleSecrets) {
    throw new Error('Broken on purpose.');
  }
  const fingerprint = createHash('sha256').update(value).digest('hex').slice(0, 12);
  app.get('/secret', { schema: { response: { 200: secretSchema } } }, async () => ({
    fingerprint,
    isExample: app.deployment.hasExampleSecrets,
  }));
}
