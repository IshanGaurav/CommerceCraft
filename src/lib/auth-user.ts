import { prisma } from '@/lib/prisma';
import { auth, currentUser } from '@clerk/nextjs/server';

/**
 * Retrieves the PostgreSQL database User ID for the currently authenticated Clerk user.
 * If the user does not yet exist in the database (e.g. signed up on localhost without webhook),
 * this function automatically creates their User record in PostgreSQL.
 */
export async function getDbUserId(): Promise<string | undefined> {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) return undefined;

    // First check if user exists in DB by clerkId or by id
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { clerkId: clerkId },
          { id: clerkId }
        ]
      }
    });

    if (!user) {
      // Fetch user profile details from Clerk
      const clerkUser = await currentUser();
      const email = clerkUser?.primaryEmailAddress?.emailAddress || `${clerkId}@example.com`;

      // Check if email already exists in User table (to prevent unique constraint error)
      user = await prisma.user.findUnique({
        where: { email }
      });

      if (user) {
        // Update existing user with this clerkId
        user = await prisma.user.update({
          where: { id: user.id },
          data: { clerkId: clerkId }
        });
      } else {
        // Automatically create new user in PostgreSQL
        user = await prisma.user.create({
          data: {
            id: clerkId, // Use clerkId as primary key ID for seamless consistency
            clerkId: clerkId,
            email,
            firstName: clerkUser?.firstName || 'Valued',
            lastName: clerkUser?.lastName || 'Customer',
          }
        });
      }
    }

    return user.id;
  } catch (error) {
    console.error('Error in getDbUserId:', error);
    return undefined;
  }
}
