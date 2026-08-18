'use server';

import { getCurrentUserRole, type UserRole } from '@/lib/rbac';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function getClientRoleAction(): Promise<UserRole> {
  await enforceActionRateLimit('user-rbac-check', 60, 60000);
  return getCurrentUserRole();
}
