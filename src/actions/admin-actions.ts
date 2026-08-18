'use server';

import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/rbac';
import { logger } from '@/lib/logger';
import { verifyServerActionOrigin } from '@/lib/security';
import { enforceActionRateLimit } from '@/lib/rate-limit';

export interface SalesReportRow {
  orderId: string;
  date: string;
  customerName: string;
  customerEmail: string;
  itemsCount: number;
  totalAmount: number;
  orderStatus: string;
  paymentStatus: string;
  paymentProvider: string;
  city: string;
  country: string;
}

export async function exportSalesReportCSVData(): Promise<SalesReportRow[]> {
  try {
    if (!(await verifyServerActionOrigin())) {
      throw new Error('CSRF verification failed.');
    }
    await enforceActionRateLimit('admin-export', 10, 60000);

    const authorized = await isAdmin();
    if (!authorized) {
      throw new Error('Access Denied: Admin privileges required.');
    }

    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: true,
        address: true,
        items: true,
        payment: true,
      },
    });

    return orders.map((order) => {
      const customerName = order.user?.firstName
        ? `${order.user.firstName} ${order.user.lastName || ''}`.trim()
        : order.address?.email
        ? order.address.email.split('@')[0]
        : 'Guest Client';

      const customerEmail = order.address?.email || order.user?.email || 'N/A';
      const itemsCount = order.items.reduce((acc, item) => acc + item.quantity, 0);

      return {
        orderId: order.id,
        date: order.createdAt.toISOString(),
        customerName,
        customerEmail,
        itemsCount,
        totalAmount: Number(order.total),
        orderStatus: order.status,
        paymentStatus: order.payment?.status || 'PENDING',
        paymentProvider: order.payment?.provider || 'N/A',
        city: order.address?.city || 'N/A',
        country: order.address?.country || 'N/A',
      };
    });
  } catch (error) {
    logger.error('Failed to export sales report data', error);
    throw new Error('Could not fetch sales data from database.');
  }
}
