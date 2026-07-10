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

    const [
      totalOrders,
      pendingOrders,
      completedOrders,
      cancelledOrders,
      totalProducts,
      totalCategories,
      revenueResult,
      recentOrders,
      gym,
    ] = await Promise.all([
      prisma.order.count({ where: whereClause }),
      prisma.order.count({ where: { ...whereClause, status: 'PENDING' } }),
      prisma.order.count({ where: { ...whereClause, status: 'COMPLETED' } }),
      prisma.order.count({ where: { ...whereClause, status: 'CANCELLED' } }),
      prisma.product.count({ where: { ...whereClause, deleteAt: null } }),
      prisma.category.count({ where: whereClause }),
      prisma.order.aggregate({
        where: { ...whereClause, status: 'COMPLETED' },
        _sum: { totalPrice: true },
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
        },
      }),
      prisma.gym.findUnique({
        where: { id: gymId },
        select: { uniquename: true },
      }),
    ]);

    return {
      success: true,
      data: {
        totalOrders,
        pendingOrders,
        completedOrders,
        cancelledOrders,
        totalProducts,
        totalCategories,
        totalRevenue: Number(revenueResult._sum.totalPrice ?? 0),
        uniquename: gym?.uniquename ?? '',
        recentOrders: recentOrders.map((o) => ({
          ...o,
          totalPrice: Number(o.totalPrice),
          createdAt:  o.createdAt?.toISOString?.() ?? String(o.createdAt),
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

