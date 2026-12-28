import * as z from 'zod/mini';

/** Which value a version got, without giving it away. */
export const secretSchema = z.object({
  fingerprint: z.string(),
  isExample: z.boolean(),
});
