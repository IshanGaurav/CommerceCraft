import * as z from 'zod';

export const productSchema = z.object({
  name: z.string().min(3, { message: 'Product name must be at least 3 characters' }).max(150),
  description: z.string().min(10, { message: 'Description must be at least 10 characters' }).max(5000),
  price: z.coerce.number().positive({ message: 'Price must be a positive number' }),
  originalPrice: z.coerce.number().nonnegative().optional().or(z.literal('')),
  inventory: z.coerce.number().int().nonnegative({ message: 'Inventory cannot be negative' }),
  categoryId: z.string().min(1, { message: 'Please select a category' }),
  images: z.array(z.string().url()).min(1, { message: 'At least one image is required' }),
  isFeatured: z.boolean().default(false),
});

export type ProductFormValues = z.infer<typeof productSchema>;

export const categorySchema = z.object({
  name: z.string().min(2, { message: 'Category name must be at least 2 characters' }).max(100),
  description: z.string().max(1000).optional(),
  imageUrl: z.string().url().optional().or(z.literal('')),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;

// Security & Validation Schemas for Server Actions

export const reviewSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().min(3, 'Review comment must be at least 3 characters').max(2000, 'Review cannot exceed 2000 characters'),
  images: z.array(z.string().url('Invalid image URL')).default([]),
});

export const reviewUpdateSchema = z.object({
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().min(3, 'Review comment must be at least 3 characters').max(2000, 'Review cannot exceed 2000 characters'),
  images: z.array(z.string().url('Invalid image URL')).default([]),
});

export const addressSchema = z.object({
  phone: z.string().min(5, 'Phone number is required').max(20, 'Phone number is too long'),
  street: z.string().min(3, 'Street address is required').max(255),
  city: z.string().min(2, 'City is required').max(100),
  state: z.string().min(2, 'State/Province is required').max(100),
  zipCode: z.string().min(3, 'Zip/Postal code is required').max(20),
  country: z.string().min(2, 'Country is required').max(100),
});

export const checkoutItemSchema = z.object({
  id: z.string().min(1, 'Product ID is required'),
  quantity: z.coerce.number().int().positive('Quantity must be greater than zero'),
  price: z.coerce.number().nonnegative('Price cannot be negative'),
});

export const checkoutOrderSchema = z.object({
  items: z.array(checkoutItemSchema).min(1, 'Cart cannot be empty'),
  address: addressSchema,
  couponCode: z.string().optional(),
  email: z.string().email('Invalid email address'),
});

export const bannerSchema = z.object({
  title: z.string().min(3, 'Banner title must be at least 3 characters').max(150),
  imageUrl: z.string().url('Invalid image URL'),
  link: z.string().url('Invalid link URL').optional().or(z.literal('')),
  position: z.coerce.number().int().nonnegative(),
  startDate: z.coerce.date().nullable().optional(),
  endDate: z.coerce.date().nullable().optional(),
  isActive: z.boolean().default(true),
});

export const couponSchema = z.object({
  code: z.string().min(3, 'Coupon code must be at least 3 characters').max(30).regex(/^[A-Z0-9_-]+$/i, 'Code must contain only letters, numbers, hyphens, or underscores'),
  discountType: z.enum(['PERCENTAGE', 'FLAT']),
  discountValue: z.coerce.number().positive('Discount value must be positive'),
  maxUses: z.coerce.number().int().positive().optional(),
  expiryDate: z.coerce.date().optional(),
});

export const syncCartItemSchema = z.object({
  id: z.string().min(1),
  quantity: z.coerce.number().int().positive('Quantity must be positive'),
});

export const syncCartSchema = z.array(syncCartItemSchema);
export const syncWishlistSchema = z.array(z.string().min(1));

export const idSchema = z.string().min(1, 'ID is required');
export const idsArraySchema = z.array(z.string().min(1)).min(1, 'At least one ID is required');
export const orderStatusSchema = z.enum(['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED']);
