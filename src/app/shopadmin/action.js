'use server';

import { prisma } from "@/lib/db";
import { verifyAuth } from "@/lib/auth";

// ─────────────────────────────────────────────
//  GET — إحصائيات لوحة التحكم
// ─────────────────────────────────────────────
export async function getDashboardStats() {
  try {
    const admin = await verifyAuth();
    const gymId = admin.id;

    const whereClause = { gymId };

    // جلب سعر التوصيل — هو ليس إيراداً للمتجر بل يعود لشركة التوصيل
    const shopInfo = await prisma.shopInfo.findUnique({
      where: { gymId },
      select: { deliveryPrice: true },
    });
    const deliveryPrice = Number(shopInfo?.deliveryPrice || 0);

    // حدود الشهر الحالي
    const today = new Date();
    const startOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1, 0, 0, 0, 0);
    const endOfCurrentMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);

    const [
      totalOrders,
      pendingOrders,
      acceptedOrders,
      deliveredOrders,
      completedOrders,
      cancelledOrders,
      totalProducts,
      totalCategories,
      completedOrdersList,
      completedOrdersThisMonthList,
      recentOrders,
      gym,
    ] = await Promise.all([
      prisma.order.count({ where: whereClause }),
      prisma.order.count({ where: { ...whereClause, status: 'PENDING' } }),
      prisma.order.count({ where: { ...whereClause, status: 'ACCEPTED' } }),
      prisma.order.count({ where: { ...whereClause, status: 'DELIVERED' } }),
      prisma.order.count({ where: { ...whereClause, status: 'COMPLETED' } }),
      prisma.order.count({ where: { ...whereClause, status: 'CANCELLED' } }),
      prisma.product.count({ where: { ...whereClause, deleteAt: null } }),
      prisma.category.count({ where: whereClause }),
      // كل الطلبات المكتملة (للإيراد الكلي)
      prisma.order.findMany({
        where: { ...whereClause, status: 'COMPLETED' },
        select: { totalPrice: true },
      }),
      // طلبات هذا الشهر المكتملة فقط (للإيراد الشهري)
      prisma.order.findMany({
        where: {
          ...whereClause,
          status: 'COMPLETED',
          createdAt: { gte: startOfCurrentMonth, lte: endOfCurrentMonth },
        },
        select: { totalPrice: true },
      }),
      prisma.order.findMany({
        where: whereClause,
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          name: true,
          status: true,
          totalPrice: true,
          createdAt: true,
          isRead: true,
        },
      }),
      prisma.gym.findUnique({
        where: { id: gymId },
        select: { uniquename: true },
      }),
    ]);

    // الإيراد الصافي الكلي (بعد خصم التوصيل)
    const totalRevenue = completedOrdersList.reduce(
      (sum, o) => sum + Math.max(0, Number(o.totalPrice) - deliveryPrice),
      0
    );

    // إيرادات هذا الشهر الصافية فقط
    const revenueThisMonth = completedOrdersThisMonthList.reduce(
      (sum, o) => sum + Math.max(0, Number(o.totalPrice) - deliveryPrice),
      0
    );

    return {
      success: true,
      data: {
        totalOrders,
        pendingOrders,
        acceptedOrders,
        deliveredOrders,
        completedOrders,
        cancelledOrders,
        totalProducts,
        totalCategories,
        totalRevenue,
        revenueThisMonth,
        uniquename: gym?.uniquename ?? '',
        recentOrders: recentOrders.map((o) => ({
          ...o,
          totalPrice: Number(o.totalPrice),
          createdAt: o.createdAt?.toISOString?.() ?? String(o.createdAt),
        })),
      },
    };
  } catch (error) {
    if (error.digest?.startsWith("NEXT_REDIRECT")) {
      throw error;
    }
    console.error('[getDashboardStats]', error);
    return { success: false, message: 'حدث خطأ أثناء جلب الإحصائيات' };
  }
}
