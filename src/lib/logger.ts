import { ZodError } from 'zod';

/**
 * Centralized logging and error handling service for CommerceCraft
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogPayload {
  message: string;
  context?: Record<string, unknown>;
  error?: unknown;
}

function formatLog(level: LogLevel, payload: LogPayload) {
  const timestamp = new Date().toISOString();
  return {
    timestamp,
    level: level.toUpperCase(),
    message: payload.message,
    ...(payload.context ? { context: payload.context } : {}),
    ...(payload.error
      ? {
          error:
            payload.error instanceof Error
              ? { message: payload.error.message, stack: payload.error.stack }
              : payload.error,
        }
      : {}),
  };
}

export const logger = {
  info: (message: string, context?: Record<string, unknown>) => {
    const logEntry = formatLog('info', { message, context });
    console.log(`[${logEntry.timestamp}] [INFO]: ${logEntry.message}`, logEntry.context || '');
  },
  warn: (message: string, context?: Record<string, unknown>) => {
    const logEntry = formatLog('warn', { message, context });
    console.warn(`[${logEntry.timestamp}] [WARN]: ${logEntry.message}`, logEntry.context || '');
  },
  error: (message: string, error?: unknown, context?: Record<string, unknown>) => {
    const logEntry = formatLog('error', { message, error, context });
    console.error(`[${logEntry.timestamp}] [ERROR]: ${logEntry.message}`, logEntry.error || '', logEntry.context || '');
  },
  debug: (message: string, context?: Record<string, unknown>) => {
    if (process.env.NODE_ENV === 'development') {
      const logEntry = formatLog('debug', { message, context });
      console.debug(`[${logEntry.timestamp}] [DEBUG]: ${logEntry.message}`, logEntry.context || '');
    }
  },
};

/**
 * Formats caught errors into user-friendly error messages for server actions.
 */
export function formatActionError(error: unknown, fallbackMessage = 'An unexpected server error occurred. Please try again later.'): string {
  // If it's a Zod validation error, return user-friendly form field error messages
  if (error instanceof ZodError) {
    const messages = error.issues.map((e) => e.message);
    return messages.join('. ');
  }

  // Check for Prisma unique constraint violation
  if (typeof error === 'object' && error !== null && 'code' in error) {
    if ((error as { code: string }).code === 'P2002') {
      return 'A record with this unique identifier already exists.';
    }
    return fallbackMessage;
  }

  // In development mode, allow Error messages for debugging; in production, mask internal runtime errors
  if (error instanceof Error) {
    if (process.env.NODE_ENV === 'development') {
      return error.message;
    }
    // Allow known safe business errors (e.g., Access Denied, Unauthorized, Invalid coupon, etc.)
    const safePrefixes = ['Access Denied', 'Unauthorized', 'Must be logged in', 'Invalid coupon', 'Coupon', 'You have already reviewed', 'Order not found', 'Not authenticated', 'Too many requests'];
    if (safePrefixes.some((prefix) => error.message.startsWith(prefix))) {
      return error.message;
    }
    return fallbackMessage;
  }

  return fallbackMessage;
}
