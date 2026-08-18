'use server';

import { prisma } from '@/lib/prisma';
import { categorySchema, CategoryFormValues, idSchema } from '@/types/zod-schemas';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '@/lib/rbac';
import { generateSlug } from '@/lib/utils';
import { logger, formatActionError } from '@/lib/logger';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function createCategory(data: CategoryFormValues) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-category', 30, 60000);

    const authorized = await isAdmin();
    if (!authorized) {
      return { success: false, error: 'Access Denied: Admin privileges required.' };
    }

    const sanitizedData = sanitizeObject(data);
    const validatedData = categorySchema.parse(sanitizedData);

    // Generate slug
    let slug = generateSlug(validatedData.name);

    // Check if slug exists
    const existing = await prisma.category.findUnique({ where: { slug } });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const category = await prisma.category.create({
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description || null,
        imageUrl: validatedData.imageUrl || null,
      },
    });

    revalidatePath('/admin/categories');
    revalidatePath('/categories');
    
    return { success: true, category };
  } catch (error) {
    logger.error('Failed to create category', error, { categoryName: data.name });
    return { success: false, error: formatActionError(error, 'Failed to create category') };
  }
}

export async function updateCategory(id: string, data: CategoryFormValues) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-category', 30, 60000);

    const authorized = await isAdmin();
    if (!authorized) {
      return { success: false, error: 'Access Denied: Admin privileges required.' };
    }

    const validId = idSchema.parse(id);
    const sanitizedData = sanitizeObject(data);
    const validatedData = categorySchema.parse(sanitizedData);

    // Get current category to see if name changed
    const currentCategory = await prisma.category.findUnique({ where: { id: validId } });
    if (!currentCategory) {
      return { success: false, error: 'Category not found' };
    }

    let slug = currentCategory.slug;
    if (currentCategory.name !== validatedData.name) {
      slug = generateSlug(validatedData.name);
      const existing = await prisma.category.findFirst({
        where: { slug, id: { not: validId } }
      });
      if (existing) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }
    }

    const category = await prisma.category.update({
      where: { id: validId },
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description || null,
        imageUrl: validatedData.imageUrl || null,
      },
    });

    revalidatePath('/admin/categories');
    revalidatePath('/categories');
    revalidatePath(`/categories/${category.slug}`);

    return { success: true, category };
  } catch (error) {
    logger.error('Failed to update category', error, { categoryId: id });
    return { success: false, error: formatActionError(error, 'Failed to update category') };
  }
}

export async function deleteCategory(id: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-category', 30, 60000);

    const authorized = await isAdmin();
    if (!authorized) {
      return { success: false, error: 'Access Denied: Admin privileges required.' };
    }

    const validId = idSchema.parse(id);

    await prisma.category.delete({
      where: { id: validId },
    });

    revalidatePath('/admin/categories');
    revalidatePath('/categories');

    return { success: true };
  } catch (error) {
    logger.error('Failed to delete category', error, { categoryId: id });
    return { success: false, error: formatActionError(error, 'Failed to delete category. Make sure it has no associated products.') };
  }
}
