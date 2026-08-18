import { auth, clerkClient } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { getDbUserId } from '@/lib/auth-user';

export type UserRole = 'ADMIN' | 'USER' | 'GUEST';

/**
 * Gets the current authenticated user's role by checking both Clerk metadata
 * and the PostgreSQL database User table.
 */
export async function getCurrentUserRole(): Promise<UserRole> {
  try {
    const { userId } = await auth();
    if (!userId) return 'GUEST';

    // 1. Check Clerk publicMetadata first
    try {
      const client = await clerkClient();
      const clerkUser = await client.users.getUser(userId);
      const roleMeta = clerkUser.publicMetadata?.role as string | undefined;
      if (roleMeta && roleMeta.toUpperCase() === 'ADMIN') {
        return 'ADMIN';
      }
    } catch (clerkErr) {
      console.warn('Could not fetch Clerk user metadata for role check:', clerkErr);
    }

    // 2. Check PostgreSQL DB User table
    const dbUserId = await getDbUserId();
    if (!dbUserId) return 'USER';

    const dbUser = await prisma.user.findUnique({
      where: { id: dbUserId },
      select: { role: true },
    });

    if (dbUser?.role === 'ADMIN') {
      return 'ADMIN';
    }

    return 'USER';
  } catch (error) {
    console.error('Error determining user role:', error);
    return 'GUEST';
  }
}

/**
 * Returns true if the current authenticated user has ADMIN privileges.
 */
export async function isAdmin(): Promise<boolean> {
  const role = await getCurrentUserRole();
  return role === 'ADMIN';
}

