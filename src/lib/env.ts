import { z } from 'zod';
import { logger } from '@/lib/logger';

const envSchema = z.object({
  DATABASE_URL: z.string().url({ message: 'DATABASE_URL must be a valid connection string URL' }),
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().min(1, { message: 'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is required' }).optional(),
  CLERK_SECRET_KEY: z.string().min(1, { message: 'CLERK_SECRET_KEY is required' }).optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional().default('http://localhost:3000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export type EnvVariables = z.infer<typeof envSchema>;

let validatedEnv: EnvVariables | null = null;

/**
 * Validates process.env against required security schemas on application startup.
 * Throws a masked, user-friendly error without exposing secrets if validation fails.
 */
export function validateEnv(): EnvVariables {
  if (validatedEnv) {
    return validatedEnv;
  }

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const errorMessages = result.error.issues.map((e) => `${e.path.join('.')}: ${e.message}`).join(', ');
    logger.error('CRITICAL: Environment variable validation failed', { errors: errorMessages });
    
    // In test or dev mode during build time, we log a warning if DATABASE_URL is placeholder, but in runtime we enforce valid URLs
    if (process.env.NODE_ENV === 'production' && !process.env.NEXT_PHASE) {
      throw new Error(`Invalid environment configuration: ${errorMessages}`);
    }
  }

  validatedEnv = result.success ? result.data : (process.env as unknown as EnvVariables);
  return validatedEnv;
}
