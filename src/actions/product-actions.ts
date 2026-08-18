'use server';

import { prisma } from '@/lib/prisma';
import { productSchema, ProductFormValues, idSchema } from '@/types/zod-schemas';
import { revalidatePath } from 'next/cache';
import { isAdmin } from '@/lib/rbac';
import { generateSlug } from '@/lib/utils';
import { logger, formatActionError } from '@/lib/logger';
import { verifyServerActionOrigin, sanitizeObject } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export async function createProduct(data: ProductFormValues) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-product', 30, 60000);

    const authorized = await isAdmin();
    if (!authorized) {
      return { success: false, error: 'Access Denied: Admin privileges required.' };
    }

    const sanitizedData = sanitizeObject(data);
    const validatedData = productSchema.parse(sanitizedData);

    // Generate slug from name
    const slug = `${generateSlug(validatedData.name)}-${Date.now().toString().slice(-4)}`;

    const product = await prisma.product.create({
      data: {
        name: validatedData.name,
        slug,
        description: validatedData.description,
        price: validatedData.price,
        originalPrice: validatedData.originalPrice || null,
        inventory: validatedData.inventory,
        categoryId: validatedData.categoryId,
        images: validatedData.images,
        isFeatured: validatedData.isFeatured,
      },
    });

    revalidatePath('/admin/products');
    revalidatePath('/categories');
    revalidatePath('/');
    
    return { success: true, product };
  } catch (error) {
    logger.error('Failed to create product', error, { productName: data.name });
    return { success: false, error: formatActionError(error, 'Failed to create product') };
  }
}

export async function updateProduct(id: string, data: ProductFormValues) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-product', 30, 60000);

    const authorized = await isAdmin();
    if (!authorized) {
      return { success: false, error: 'Access Denied: Admin privileges required.' };
    }

    const validId = idSchema.parse(id);
    const sanitizedData = sanitizeObject(data);
    const validatedData = productSchema.parse(sanitizedData);

    const product = await prisma.product.update({
      where: { id: validId },
      data: {
        name: validatedData.name,
        description: validatedData.description,
        price: validatedData.price,
        originalPrice: validatedData.originalPrice || null,
        inventory: validatedData.inventory,
        categoryId: validatedData.categoryId,
        images: validatedData.images,
        isFeatured: validatedData.isFeatured,
      },
    });

    revalidatePath('/admin/products');
    revalidatePath(`/product/${product.slug}`);
    revalidatePath('/categories');
    revalidatePath('/');

    return { success: true, product };
  } catch (error) {
    logger.error('Failed to update product', error, { productId: id });
    return { success: false, error: formatActionError(error, 'Failed to update product') };
  }
}

export async function deleteProduct(id: string) {
  try {
    if (!(await verifyServerActionOrigin())) {
      return { success: false, error: 'CSRF verification failed.' };
    }
    await enforceActionRateLimit('admin-product', 30, 60000);

    const authorized = await isAdmin();
    if (!authorized) {
      return { success: false, error: 'Access Denied: Admin privileges required.' };
    }

    const validId = idSchema.parse(id);

    await prisma.product.delete({
      where: { id: validId },
    });

    revalidatePath('/admin/products');
    revalidatePath('/categories');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    logger.error('Failed to delete product', error, { productId: id });
    return { success: false, error: formatActionError(error, 'Failed to delete product') };
  }
}
