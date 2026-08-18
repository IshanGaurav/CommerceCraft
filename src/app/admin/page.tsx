import { prisma } from '@/lib/prisma';
import dynamic from 'next/dynamic';
import { AnalyticsCards } from '@/components/admin/AnalyticsCards';
import { RecentOrdersTable } from '@/components/admin/RecentOrdersTable';
import { ExportReportButton } from '@/components/admin/ExportReportButton';
import { BestSellingProducts, BestSellerItem } from '@/components/admin/BestSellingProducts';
import { TopCustomers, TopCustomerItem } from '@/components/admin/TopCustomers';
import { subDays, format } from 'date-fns';
import type { DailyChartData, CategoryChartData, StatusChartData } from '@/components/admin/SalesAnalyticsCharts';
import type { InventoryCategoryDist, CriticalProduct } from '@/components/admin/InventoryInsights';

// Dynamically import Recharts-heavy client components to optimize bundle size and enable code-splitting
const SalesAnalyticsCharts = dynamic(
  () => import('@/components/admin/SalesAnalyticsCharts').then((mod) => mod.SalesAnalyticsCharts),
  {
    loading: () => <div className="h-96 w-full animate-pulse rounded-3xl bg-slate-100/80 border border-slate-200/80 dark:bg-slate-900/80 dark:border-slate-800" />,
  }
);

const InventoryInsights = dynamic(
  () => import('@/components/admin/InventoryInsights').then((mod) => mod.InventoryInsights),
  {
    loading: () => <div className="h-96 w-full animate-pulse rounded-3xl bg-slate-100/80 border border-slate-200/80 dark:bg-slate-900/80 dark:border-slate-800" />,
  }
);

export const metadata = {
  title: 'Admin Dashboard | CommerceCraft',
};

// Revalidate dashboard dynamically
export const revalidate = 0;

export default async function AdminDashboardPage() {
  const thirtyDaysAgo = subDays(new Date(), 30);

  // 1. Optimized Database Queries: Use aggregations, groupBy, and targeted select statements instead of full table memory scans
  const [
    allProducts,
    totalUsers,
    totalOrdersCount,
    revenueAgg,
    statusGroup,
    recentOrders,
    recentCompletedOrders,
    completedOrderItems,
  ] = await Promise.all([
    // Only select minimal fields needed for analytics & inventory
    prisma.product.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        inventory: true,
        images: true,
        category: {
          select: { name: true },
        },
      },
    }),
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: 'CANCELLED' } },
    }),
    // Group orders by status directly in PostgreSQL
    prisma.order.groupBy({
      by: ['status'],
      _count: { _all: true },
    }),
    // Only fetch top 5 recent orders for the table
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        address: true,
        user: true,
        items: {
          include: {
            product: {
              select: {
                name: true,
                images: true,
                category: { select: { name: true } },
              },
            },
          },
        },
      },
    }),
    // Fetch minimal order data for 30-day daily charts and VIP customers
    prisma.order.findMany({
      where: { status: { not: 'CANCELLED' } },
      select: {
        id: true,
        userId: true,
        total: true,
        createdAt: true,
        address: { select: { email: true } },
        user: { select: { firstName: true, lastName: true, email: true } },
      },
    }),
    // Fetch only items from completed orders for best-sellers and category revenue
    prisma.orderItem.findMany({
      where: { order: { status: { not: 'CANCELLED' } } },
      select: {
        productId: true,
        quantity: true,
        price: true,
      },
    }),
  ]);

  const totalProducts = allProducts.length;
  const totalOrders = totalOrdersCount;
  const totalRevenue = Number(revenueAgg._sum.total || 0);

  // -------------------------------------------------------------
  // 2. Compute Sales Analytics Charts Data (Daily, Status, Category)
  // -------------------------------------------------------------
  const dailyMap: Record<string, { revenue: number; orders: number }> = {};
  for (let i = 29; i >= 0; i--) {
    const dateStr = format(subDays(new Date(), i), 'MMM dd');
    dailyMap[dateStr] = { revenue: 0, orders: 0 };
  }

  recentCompletedOrders.forEach((order) => {
    if (new Date(order.createdAt) >= thirtyDaysAgo) {
      const dateStr = format(new Date(order.createdAt), 'MMM dd');
      if (dailyMap[dateStr]) {
        dailyMap[dateStr].revenue += Number(order.total);
        dailyMap[dateStr].orders += 1;
      }
    }
  });

  const dailyChartData: DailyChartData[] = Object.entries(dailyMap).map(([date, stats]) => ({
    date,
    revenue: stats.revenue,
    orders: stats.orders,
  }));

  // Order Status Distribution
  const statusColors: Record<string, string> = {
    DELIVERED: '#10b981',
    SHIPPED: '#a855f7',
    PROCESSING: '#3b82f6',
    PENDING: '#f59e0b',
    CANCELLED: '#f43f5e',
  };
  const statusCounts: Record<string, number> = {};
  statusGroup.forEach((group) => {
    statusCounts[group.status] = group._count._all;
  });
  const statusChartData: StatusChartData[] = Object.entries(statusCounts).map(([status, count]) => ({
    name: status,
    value: count,
    color: statusColors[status] || '#64748b',
  }));

  // Revenue by Category
  const catPalette = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6', '#14b8a6'];
  const catRevMap: Record<string, number> = {};
  const productMap = new Map(allProducts.map((p) => [p.id, p]));

  completedOrderItems.forEach((item) => {
    const prod = productMap.get(item.productId);
    const catName = prod?.category?.name || 'Uncategorized';
    catRevMap[catName] = (catRevMap[catName] || 0) + Number(item.price) * item.quantity;
  });

  // If no sales yet, fallback to valuing inventory by category so chart looks vibrant
  if (Object.keys(catRevMap).length === 0) {
    allProducts.forEach((p) => {
      const catName = p.category?.name || 'Uncategorized';
      catRevMap[catName] = (catRevMap[catName] || 0) + Number(p.price) * p.inventory;
    });
  }

  const categoryChartData: CategoryChartData[] = Object.entries(catRevMap).map(([name, value], idx) => ({
    name,
    value,
    color: catPalette[idx % catPalette.length],
  }));

  // -------------------------------------------------------------
  // 3. Compute Inventory Insights & Stock Health
  // -------------------------------------------------------------
  const totalUnits = allProducts.reduce((sum, p) => sum + p.inventory, 0);
  const totalValuation = allProducts.reduce((sum, p) => sum + Number(p.price) * p.inventory, 0);
  const outOfStockCount = allProducts.filter((p) => p.inventory === 0).length;
  const lowStockCount = allProducts.filter((p) => p.inventory > 0 && p.inventory <= 10).length;

  const catStockMap: Record<string, { count: number; totalInventory: number }> = {};
  allProducts.forEach((p) => {
    const catName = p.category?.name || 'Uncategorized';
    if (!catStockMap[catName]) catStockMap[catName] = { count: 0, totalInventory: 0 };
    catStockMap[catName].count += 1;
    catStockMap[catName].totalInventory += p.inventory;
  });

  const categoryDist: InventoryCategoryDist[] = Object.entries(catStockMap).map(([name, stats]) => ({
    name,
    count: stats.count,
    totalInventory: stats.totalInventory,
    percentage: totalUnits > 0 ? (stats.totalInventory / totalUnits) * 100 : 0,
  }));

  const criticalProducts: CriticalProduct[] = allProducts
    .filter((p) => p.inventory <= 10)
    .sort((a, b) => a.inventory - b.inventory)
    .slice(0, 5)
    .map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      inventory: p.inventory,
      price: Number(p.price),
      category: p.category?.name || 'Uncategorized',
    }));

  // -------------------------------------------------------------
  // 4. Compute Best Selling Products (Top 5)
  // -------------------------------------------------------------
  const productSalesMap: Record<string, { unitsSold: number; totalRevenue: number }> = {};
  completedOrderItems.forEach((item) => {
    if (!productSalesMap[item.productId]) {
      productSalesMap[item.productId] = { unitsSold: 0, totalRevenue: 0 };
    }
    productSalesMap[item.productId].unitsSold += item.quantity;
    productSalesMap[item.productId].totalRevenue += Number(item.price) * item.quantity;
  });

  let sortedBestSellerIds = Object.keys(productSalesMap).sort(
    (a, b) => productSalesMap[b].totalRevenue - productSalesMap[a].totalRevenue
  );

  // If fewer than 5 sold products, backfill with top products from inventory
  if (sortedBestSellerIds.length < 5) {
    const backfillIds = allProducts
      .filter((p) => !sortedBestSellerIds.includes(p.id))
      .slice(0, 5 - sortedBestSellerIds.length)
      .map((p) => p.id);
    sortedBestSellerIds = [...sortedBestSellerIds, ...backfillIds];
  }

  const bestSellers: BestSellerItem[] = sortedBestSellerIds.slice(0, 5).map((id) => {
    const prod = productMap.get(id);
    const stats = productSalesMap[id] || { unitsSold: 0, totalRevenue: 0 };
    return {
      id,
      name: prod?.name || 'Unknown Product',
      slug: prod?.slug || '',
      image: prod?.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
      category: prod?.category?.name || 'Uncategorized',
      unitsSold: stats.unitsSold,
      totalRevenue: stats.totalRevenue,
      inventory: prod?.inventory || 0,
    };
  });

  // -------------------------------------------------------------
  // 5. Compute Top Customers (Top 5 VIPs)
  // -------------------------------------------------------------
  const customerMap: Record<
    string,
    { name: string; email: string; ordersCount: number; totalSpent: number; lastOrderDate: string }
  > = {};

  recentCompletedOrders.forEach((order) => {
    const key = order.userId || order.address?.email || order.id;
    const name = order.user?.firstName
      ? `${order.user.firstName} ${order.user.lastName || ''}`.trim()
      : order.address?.email
      ? order.address.email.split('@')[0]
      : 'Guest Client';
    const email = order.address?.email || order.user?.email || 'N/A';

    if (!customerMap[key]) {
      customerMap[key] = {
        name,
        email,
        ordersCount: 0,
        totalSpent: 0,
        lastOrderDate: order.createdAt.toISOString(),
      };
    }
    customerMap[key].ordersCount += 1;
    customerMap[key].totalSpent += Number(order.total);
    if (new Date(order.createdAt) > new Date(customerMap[key].lastOrderDate)) {
      customerMap[key].lastOrderDate = order.createdAt.toISOString();
    }
  });

  const topCustomers: TopCustomerItem[] = Object.entries(customerMap)
    .map(([userId, data]) => ({
      userId,
      ...data,
    }))
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5);

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Export Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-1">
            Executive Dashboard
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Real-time analytics, inventory health, and revenue intelligence.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ExportReportButton />
        </div>
      </div>

      {/* 1. Key Metrics Cards */}
      <AnalyticsCards
        stats={{
          revenue: totalRevenue,
          ordersCount: totalOrders,
          productsCount: totalProducts,
          usersCount: totalUsers,
        }}
      />

      {/* 2. Interactive Visual Analytics */}
      <SalesAnalyticsCharts
        dailyData={dailyChartData}
        categoryData={categoryChartData}
        statusData={statusChartData}
      />

      {/* 3. Deep Dive Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <BestSellingProducts products={bestSellers} />
        <TopCustomers customers={topCustomers} />
      </div>

      {/* 4. Inventory Intelligence & Stock Health */}
      <InventoryInsights
        totalUnits={totalUnits}
        totalValuation={totalValuation}
        outOfStockCount={outOfStockCount}
        lowStockCount={lowStockCount}
        categoryDistribution={categoryDist}
        criticalProducts={criticalProducts}
      />

      {/* 5. Recent Transactions */}
      <RecentOrdersTable orders={recentOrders} />
    </div>
  );
}
